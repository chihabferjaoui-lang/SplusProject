import {
  backendConfigured,
  checkAuthService,
  getSignedInUser,
  getStaffRole,
  getSupabaseClient,
  turnstileConfigured
} from "./supabase-client.js";

const pageRole = document.body.dataset.loginRole;
const urlParams = new URLSearchParams(window.location.search);
const nextTarget = urlParams.get("next") === "booking" ? "booking" : "";
const initialMode = urlParams.get("mode") || "";
const verifyRequiredNotice = urlParams.get("verify_required") === "1";
const hasLocalApi = !window.location.hostname.endsWith(".github.io") && window.location.protocol !== "file:";

const message = document.querySelector("[data-auth-message]");
const loginForm = document.querySelector("[data-login-form]");
const resetForm = document.querySelector("[data-reset-form]");
const claimSection = document.querySelector("[data-admin-claim]");
const claimForm = document.querySelector("[data-claim-form]");
const signupDetails = document.querySelector("[data-signup-details]");
const signupForm = document.querySelector("[data-signup-form]");
const verifyForm = document.querySelector("[data-verify-form]");
const verifyEmailLabel = document.querySelector("[data-verify-email-label]");
const resendCodeBtn = document.querySelector("[data-resend-code]");
const cancelVerifyBtn = document.querySelector("[data-cancel-verify]");

let localAuthAvailable = false;

let resetCaptchaToken = "";
let resetCaptchaWidgetId = null;
let captchaScriptPromise;
let authServiceAvailable = false;
let pendingVerification = null; // { email: string, otpType: "signup" | "email" }
let resendCooldownTimer = null;

const BLOCKED_DISPOSABLE_DOMAINS = new Set([
  "example.com",
  "example.org",
  "example.net",
  "test.com",
  "test.org",
  "test.net",
  "fake.com",
  "fakeinbox.com",
  "invalid.com",
  "localhost",
  "mailinator.com",
  "guerrillamail.com",
  "guerrillamail.org",
  "guerrillamail.net",
  "sharklasers.com",
  "tempmail.com",
  "temp-mail.org",
  "temp-mail.io",
  "10minutemail.com",
  "10minutemail.net",
  "yopmail.com",
  "yopmail.fr",
  "trashmail.com",
  "throwawaymail.com",
  "getnada.com",
  "dispostable.com",
  "maildrop.cc",
  "mintemail.com",
  "mytemp.email",
  "mohmal.com",
  "emailondeck.com",
  "burnermail.io"
]);

function showMessage(text, kind = "info") {
  message.textContent = text;
  message.dataset.kind = kind;
}

function signupErrorMessage(error) {
  const errorMessage = error.message || "";
  const errorCode = error.code?.toLowerCase();
  if (
    errorCode === "user_already_exists" ||
    errorCode === "email_exists" ||
    /\b(already registered|already exists)\b/i.test(errorMessage)
  ) {
    return "An account with this email address is already registered. Sign in or reset your password instead.";
  }
  return errorMessage || "We could not create your account. Please try again.";
}

function setFormBusy(form, busy) {
  if (!form) return;
  form.querySelectorAll("button, input").forEach((control) => {
    control.disabled = busy;
  });
}

function getStudentRedirectUrl() {
  const target = nextTarget === "booking" ? "student.html?book=1#book-class" : "student.html";
  return new URL(target, window.location.href).href;
}

function studentRedirect() {
  window.location.replace(getStudentRedirectUrl());
}

function adminRedirect() {
  window.location.replace(new URL("admin.html", window.location.href).href);
}

function showVerificationStep(email, otpType, customNotice = "") {
  pendingVerification = { email, otpType };
  loginForm.hidden = true;
  if (resetForm) resetForm.hidden = true;
  if (signupDetails) signupDetails.hidden = true;
  if (verifyForm) {
    verifyForm.hidden = false;
    verifyForm.reset();
    if (verifyEmailLabel) verifyEmailLabel.textContent = email;
    verifyForm.elements.code?.focus();
  }
  showMessage(
    customNotice ||
      `We sent a verification code to ${email}. Enter the code from your email to verify your account.`,
    "success"
  );
  startResendCooldown(30);
}

function hideVerificationStep() {
  pendingVerification = null;
  if (resendCooldownTimer) {
    window.clearInterval(resendCooldownTimer);
    resendCooldownTimer = null;
  }
  if (resendCodeBtn) {
    resendCodeBtn.disabled = false;
    resendCodeBtn.textContent = "Resend verification code";
  }
  if (verifyForm) verifyForm.hidden = true;
  if (signupDetails) signupDetails.hidden = false;
  loginForm.hidden = false;
}

function startResendCooldown(seconds = 30) {
  if (!resendCodeBtn) return;
  if (resendCooldownTimer) window.clearInterval(resendCooldownTimer);
  let remaining = seconds;
  resendCodeBtn.disabled = true;
  resendCodeBtn.textContent = `Resend code (${remaining}s)`;
  resendCooldownTimer = window.setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      window.clearInterval(resendCooldownTimer);
      resendCooldownTimer = null;
      resendCodeBtn.disabled = false;
      resendCodeBtn.textContent = "Resend verification code";
    } else {
      resendCodeBtn.textContent = `Resend code (${remaining}s)`;
    }
  }, 1000);
}

async function validateRealEmail(email) {
  const normalized = String(email || "").trim().toLowerCase();
  const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
  if (!emailRegex.test(normalized) || normalized.length > 254) {
    throw new Error("Please enter a valid email address.");
  }

  const domain = normalized.split("@")[1] || "";
  const tld = domain.split(".").pop() || "";
  if (
    !domain ||
    BLOCKED_DISPOSABLE_DOMAINS.has(domain) ||
    tld === "local" ||
    tld === "internal" ||
    tld === "invalid" ||
    tld === "test" ||
    tld === "localhost" ||
    tld.length < 2
  ) {
    throw new Error("Temporary, test, or disposable emails are not allowed. Please use a real email address.");
  }

  if (!window.location.hostname.endsWith(".github.io") && window.location.protocol !== "file:") {
    let response;
    try {
      response = await fetch("api/auth/validate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalized })
      });
    } catch {
      return normalized;
    }

    if (response.ok) {
      return normalized;
    }

    let serverError = "Please enter a real email address that can receive mail.";
    try {
      const payload = await response.json();
      if (payload?.error) serverError = payload.error;
    } catch {
      // Keep fallback message when response body is not JSON.
    }
    if (response.status >= 400 && response.status < 500 && response.status !== 404) {
      throw new Error(serverError);
    }
  }

  return normalized;
}

async function ensureTurnstile() {
  if (window.turnstile) return;
  if (!captchaScriptPromise) {
    captchaScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error("The security check could not be loaded. Please try again later."));
      document.head.append(script);
    });
  }
  await captchaScriptPromise;
}

async function renderResetCaptcha() {
  if (!resetForm || resetCaptchaWidgetId !== null || !turnstileConfigured) return;
  try {
    await ensureTurnstile();
    resetCaptchaWidgetId = window.turnstile.render(resetForm.querySelector("[data-reset-captcha]"), {
      sitekey: window.SPLUS_SUPABASE_CONFIG.turnstileSiteKey,
      callback: (token) => {
        resetCaptchaToken = token;
        resetForm.querySelector('button[type="submit"]').disabled = false;
      },
      "expired-callback": () => {
        resetCaptchaToken = "";
        resetForm.querySelector('button[type="submit"]').disabled = true;
      },
      "error-callback": () => {
        resetCaptchaToken = "";
        showMessage("The security check failed to load. Please try again later.", "error");
      }
    });
    resetForm.querySelector('button[type="submit"]').disabled = true;
  } catch (error) {
    showMessage(error.message, "error");
  }
}

async function fetchLocalStaffSession() {
  if (!hasLocalApi) return null;
  try {
    const resp = await fetch("api/auth/session", {
      credentials: "same-origin",
      cache: "no-store"
    });
    if (!resp.ok) return null;
    localAuthAvailable = true;
    return await resp.json();
  } catch {
    return null;
  }
}

async function routeSignedInUser(supabase, user) {
  if (!user) return false;
  let staffRole = null;
  try {
    staffRole = await getStaffRole(supabase, user.id);
  } catch (error) {
    await supabase.auth.signOut();
    throw error;
  }

  if (staffRole === "admin" || staffRole === "teacher") {
    adminRedirect();
    return true;
  }

  if (pageRole === "admin") {
    await supabase.auth.signOut();
    showMessage("This account is not authorized for staff or teacher access.", "error");
    return true;
  }

  if (!user.email_confirmed_at) {
    const email = user.email || "";
    await supabase.auth.signOut();
    if (email && verifyForm) {
      showVerificationStep(
        email,
        "signup",
        `Please verify your email address (${email}) before accessing your student portal.`
      );
    } else {
      showMessage("Please verify your email address before signing in.", "error");
    }
    return false;
  }

  studentRedirect();
  return true;
}

if (signupDetails && initialMode === "signup") {
  signupDetails.open = true;
}

const loginSubmitButton = loginForm.querySelector('button[type="submit"]');
const signupSubmitButton = signupForm?.querySelector('button[type="submit"]');
const resetSubmitButton = resetForm?.querySelector('button[type="submit"]');
loginSubmitButton.disabled = true;
if (signupSubmitButton) signupSubmitButton.disabled = true;
if (resetSubmitButton) resetSubmitButton.disabled = true;

if (!backendConfigured) {
  showMessage("Sign-in is temporarily unavailable while the academy configures its secure account service.", "info");
} else {
  showMessage("Connecting to the secure account service…", "info");
}

document.querySelector("[data-show-reset]")?.addEventListener("click", async () => {
  resetForm.elements.email.value = loginForm.elements.email.value.trim();
  loginForm.hidden = true;
  if (verifyForm) verifyForm.hidden = true;
  resetForm.hidden = false;
  showMessage(authServiceAvailable
    ? ""
    : backendConfigured
      ? "Password recovery is unavailable while the secure account service is being checked or is offline."
      : "Password recovery is unavailable until the academy configures its secure account service.");
  if (authServiceAvailable && turnstileConfigured) await renderResetCaptcha();
  else if (authServiceAvailable) resetSubmitButton.disabled = false;
});

document.querySelector("[data-cancel-reset]")?.addEventListener("click", () => {
  resetForm.reset();
  resetForm.hidden = true;
  loginForm.hidden = false;
  resetCaptchaToken = "";
  if (resetCaptchaWidgetId !== null) window.turnstile.reset(resetCaptchaWidgetId);
  resetSubmitButton.disabled = !authServiceAvailable || turnstileConfigured;
  showMessage("");
});

cancelVerifyBtn?.addEventListener("click", () => {
  hideVerificationStep();
  showMessage("Sign in with your verified email and password, or create an account.", "info");
});

if (pageRole === "admin") {
  const localSession = await fetchLocalStaffSession();
  if (localSession?.authenticated && (localSession.role === "admin" || localSession.role === "teacher")) {
    adminRedirect();
  } else {
    if (localAuthAvailable) {
      loginSubmitButton.disabled = false;
    }
    if (localSession?.claimRequired && claimSection) {
      claimSection.hidden = false;
    }
  }
}

if (backendConfigured) {
  try {
    await checkAuthService();
    authServiceAvailable = true;
    loginSubmitButton.disabled = false;
    if (signupSubmitButton) signupSubmitButton.disabled = false;
    if (resetSubmitButton) resetSubmitButton.disabled = turnstileConfigured;
    if (verifyRequiredNotice) {
      showMessage("Email verification is required. Please verify your email code before signing in.", "error");
    } else if (nextTarget === "booking") {
      showMessage(
        initialMode === "signup"
          ? "Create your real student account below and enter the email verification code to book your class."
          : "Sign in to your student account or create a new one below to book your class.",
        "info"
      );
    } else if (pageRole === "admin" && claimSection && !claimSection.hidden) {
      showMessage("Claim the administrator account above or sign in with your staff/teacher credentials.", "info");
    } else {
      showMessage("Secure account service connected.", "success");
    }
  } catch (error) {
    if (pageRole === "admin" && localAuthAvailable) {
      showMessage("Staff and teacher sign-in ready.", "success");
    } else {
      showMessage(`Could not connect to the account service: ${error.message}`, "error");
    }
  }

  if (authServiceAvailable) {
    try {
      const supabase = getSupabaseClient();
      const user = await getSignedInUser(supabase);
      await routeSignedInUser(supabase, user);
    } catch (error) {
      showMessage(`Could not check your account: ${error.message}`, "error");
    }
  }
}

claimForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!hasLocalApi) return;

  const formData = new FormData(claimForm);
  const fullName = String(formData.get("fullName") || "").trim();
  const rawEmail = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  setFormBusy(claimForm, true);
  try {
    if (fullName.length < 2) {
      throw new Error("Please enter your full name (at least 2 characters).");
    }
    if (password.length < 8) {
      throw new Error("Administrator password must be at least 8 characters.");
    }
    const email = await validateRealEmail(rawEmail);
    const resp = await fetch("api/auth/admin-claim", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
        "X-Requested-With": "SPlusWorkspace"
      },
      body: JSON.stringify({ fullName, email, password })
    });
    const payload = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      throw new Error(payload?.error || "Could not claim administrator account.");
    }
    showMessage("Administrator account ready! Opening workspace…", "success");
    adminRedirect();
  } catch (error) {
    showMessage(error.message, "error");
    setFormBusy(claimForm, false);
  }
});

resetForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!authServiceAvailable) {
    showMessage("Password recovery is unavailable because the account service is not connected.", "error");
    return;
  }
  if (turnstileConfigured && !resetCaptchaToken) {
    showMessage("Complete the security check before requesting a password reset.", "error");
    return;
  }

  const formData = new FormData(resetForm);
  setFormBusy(resetForm, true);
  try {
    const supabase = getSupabaseClient();
    const redirectUrl = new URL("reset-password.html", window.location.href);
    redirectUrl.searchParams.set("role", pageRole);
    const options = { redirectTo: redirectUrl.href };
    if (resetCaptchaToken) options.captchaToken = resetCaptchaToken;
    const { error } = await supabase.auth.resetPasswordForEmail(
      String(formData.get("email")).trim(),
      options
    );
    if (error) throw error;

    showMessage("If an account exists for that email, a secure password reset link will be sent there.", "success");
    resetForm.elements.email.value = String(formData.get("email")).trim();
  } catch (error) {
    showMessage(`Could not send a password reset email: ${error.message}`, "error");
  } finally {
    resetCaptchaToken = "";
    if (resetCaptchaWidgetId !== null) window.turnstile.reset(resetCaptchaWidgetId);
    setFormBusy(resetForm, false);
    resetSubmitButton.disabled = turnstileConfigured;
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!authServiceAvailable && !(pageRole === "admin" && localAuthAvailable)) {
    showMessage("Sign-in is unavailable because the account service is not connected.", "error");
    return;
  }
  const formData = new FormData(loginForm);
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const password = String(formData.get("password") || "");
  setFormBusy(loginForm, true);
  try {
    if (pageRole === "admin" && localAuthAvailable) {
      const localResp = await fetch("api/auth/staff-login", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "SPlusWorkspace"
        },
        body: JSON.stringify({ email, password })
      });
      if (localResp.ok) {
        adminRedirect();
        return;
      }
      if (!authServiceAvailable) {
        const errPayload = await localResp.json().catch(() => ({}));
        throw new Error(errPayload?.error || "Invalid email or password.");
      }
    }

    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) {
      const msg = error.message || "";
      if (/email not confirmed/i.test(msg) || error.code === "email_not_confirmed") {
        if (verifyForm && email && pageRole !== "admin") {
          await supabase.auth.resend({
            type: "signup",
            email,
            options: { emailRedirectTo: getStudentRedirectUrl() }
          }).catch(() => null);
          setFormBusy(loginForm, false);
          showVerificationStep(
            email,
            "signup",
            `Your email (${email}) is not verified yet. We sent a verification code—enter it below to finish signing in.`
          );
          return;
        }
      }
      throw error;
    }

    let staffRole = null;
    try {
      staffRole = await getStaffRole(supabase, data.user.id);
    } catch (roleError) {
      await supabase.auth.signOut();
      throw roleError;
    }

    if (pageRole === "admin") {
      if (staffRole !== "admin" && staffRole !== "teacher") {
        await supabase.auth.signOut();
        throw new Error("This account is not authorized for the staff or teacher workspace.");
      }
      adminRedirect();
      return;
    }

    if (staffRole === "admin" || staffRole === "teacher") {
      adminRedirect();
      return;
    }

    if (!data.user?.email_confirmed_at) {
      await supabase.auth.signOut();
      if (verifyForm && email) {
        await supabase.auth.resend({
          type: "signup",
          email,
          options: { emailRedirectTo: getStudentRedirectUrl() }
        }).catch(() => null);
        setFormBusy(loginForm, false);
        showVerificationStep(email, "signup");
        return;
      }
      throw new Error("Please verify your email address before signing in.");
    }

    studentRedirect();
  } catch (error) {
    showMessage(error.message, "error");
    setFormBusy(loginForm, false);
  }
});

signupForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!authServiceAvailable) {
    showMessage("Account creation is unavailable because the account service is not connected.", "error");
    return;
  }

  const formData = new FormData(signupForm);
  const fullName = String(formData.get("fullName") || "").trim();
  const rawEmail = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  setFormBusy(signupForm, true);
  try {
    if (fullName.length < 2) {
      throw new Error("Please enter your full name (at least 2 characters).");
    }

    const email = await validateRealEmail(rawEmail);
    const supabase = getSupabaseClient();
    const emailRedirectTo = getStudentRedirectUrl();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
        emailRedirectTo
      }
    });
    if (error) throw error;

    if (data.user?.identities?.length === 0) {
      showMessage("An account with this email address is already registered. Sign in or reset your password instead.", "error");
      return;
    }

    // Never allow immediate unverified login even if an auto-confirm trigger exists:
    // require proof of inbox ownership via a real verification code.
    if (data.session) {
      await supabase.auth.signOut();
      const { error: otpError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: false,
          emailRedirectTo
        }
      });
      if (otpError) {
        showVerificationStep(
          email,
          "email",
          `Account created for ${email}. Click "Resend verification code" if your code did not arrive yet.`
        );
      } else {
        showVerificationStep(
          email,
          "email",
          `We sent a verification code to ${email}. Enter the code from your inbox below to confirm your real email and sign in.`
        );
      }
      signupForm.reset();
      return;
    }

    signupForm.reset();
    showVerificationStep(
      email,
      "signup",
      `Verification code sent to ${email}. Check your inbox and enter the code below to complete registration.`
    );
  } catch (error) {
    showMessage(signupErrorMessage(error), "error");
  } finally {
    setFormBusy(signupForm, false);
  }
});

verifyForm?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!authServiceAvailable || !pendingVerification) {
    showMessage("Please register or sign in first.", "error");
    return;
  }

  const formData = new FormData(verifyForm);
  const token = String(formData.get("code") || "").trim().replace(/\s+/g, "");
  if (!/^\d{6,8}$/.test(token)) {
    showMessage("Enter the 6-digit verification code sent to your email.", "error");
    return;
  }

  setFormBusy(verifyForm, true);
  try {
    const supabase = getSupabaseClient();
    const { data, error } = await supabase.auth.verifyOtp({
      email: pendingVerification.email,
      token,
      type: pendingVerification.otpType
    });
    if (error) throw error;

    const user = data?.user || (await getSignedInUser(supabase));
    if (!user) {
      throw new Error("Verification completed, please sign in with your email and password.");
    }

    showMessage("Email verified! Opening your student account…", "success");
    await routeSignedInUser(supabase, user);
  } catch (error) {
    showMessage(`Verification failed: ${error.message || "Check your code and try again."}`, "error");
    setFormBusy(verifyForm, false);
  }
});

resendCodeBtn?.addEventListener("click", async () => {
  if (!authServiceAvailable || !pendingVerification) return;
  resendCodeBtn.disabled = true;
  try {
    const supabase = getSupabaseClient();
    const emailRedirectTo = getStudentRedirectUrl();
    if (pendingVerification.otpType === "signup") {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: pendingVerification.email,
        options: { emailRedirectTo }
      });
      if (error) throw error;
    } else {
      const { error } = await supabase.auth.signInWithOtp({
        email: pendingVerification.email,
        options: {
          shouldCreateUser: false,
          emailRedirectTo
        }
      });
      if (error) throw error;
    }
    showMessage(`A new verification code was sent to ${pendingVerification.email}. Check your inbox or spam folder.`, "success");
    startResendCooldown(30);
  } catch (error) {
    showMessage(`Could not resend verification code: ${error.message}`, "error");
    resendCodeBtn.disabled = false;
  }
});

document.addEventListener("visibilitychange", async () => {
  if (document.hidden || !pendingVerification || !authServiceAvailable) return;
  try {
    const supabase = getSupabaseClient();
    const user = await getSignedInUser(supabase);
    if (user && user.email_confirmed_at) {
      showMessage("Email verified! Opening your student account…", "success");
      await routeSignedInUser(supabase, user);
    }
  } catch {
    // Ignore background session check errors while awaiting manual code entry.
  }
});
