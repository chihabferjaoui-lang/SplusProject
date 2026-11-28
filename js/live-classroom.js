(() => {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  const INITIAL_ROOM = (params.get("room") || "SPLUS-LIVE").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 24) || "SPLUS-LIVE";
  const INITIAL_ROLE = params.get("role") === "host" ? "host" : "student";
  const INITIAL_NAME = (params.get("name") || "").trim();
  const INITIAL_TITLE = (params.get("title") || "").trim();
  const INITIAL_LESSON_ID = (params.get("lessonId") || "").trim();
  const IS_EMBED = params.get("embed") === "1";

  const RTC_CONFIG = {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" }
    ]
  };

  // DOM References
  const greenRoomView = document.getElementById("greenRoomView");
  const waitingRoomView = document.getElementById("waitingRoomView");
  const endedRoomView = document.getElementById("endedRoomView");
  const meetingRoomView = document.getElementById("meetingRoomView");

  const previewVideo = document.getElementById("previewVideo");
  const previewAvatar = document.getElementById("previewAvatar");
  const previewAvatarInitials = document.getElementById("previewAvatarInitials");
  const previewMediaStatus = document.getElementById("previewMediaStatus");
  const previewAudioMeterFill = document.getElementById("previewAudioMeterFill");
  const grDeviceNotice = document.getElementById("grDeviceNotice");
  const grRoomTitle = document.getElementById("grRoomTitle");
  const grRoomCodeBadge = document.getElementById("grRoomCodeBadge");

  const inputDisplayName = document.getElementById("inputDisplayName");
  const selectRole = document.getElementById("selectRole");
  const inputRoomCode = document.getElementById("inputRoomCode");
  const selectMicDevice = document.getElementById("selectMicDevice");
  const selectCamDevice = document.getElementById("selectCamDevice");

  const btnPreAudio = document.getElementById("btnPreAudio");
  const btnPreVideo = document.getElementById("btnPreVideo");
  const preAudioIcon = document.getElementById("preAudioIcon");
  const preAudioLabel = document.getElementById("preAudioLabel");
  const preVideoIcon = document.getElementById("preVideoIcon");
  const preVideoLabel = document.getElementById("preVideoLabel");

  const stageColumn = document.getElementById("stageColumn");
  const stagePresentationArea = document.getElementById("stagePresentationArea");
  const screenShareStage = document.getElementById("screenShareStage");
  const screenShareVideo = document.getElementById("screenShareVideo");
  const screenShareLabel = document.getElementById("screenShareLabel");
  const btnStopScreenStage = document.getElementById("btnStopScreenStage");
  const whiteboardStage = document.getElementById("whiteboardStage");
  const whiteboardCanvas = document.getElementById("whiteboardCanvas");
  const lessonStage = document.getElementById("lessonStage");
  const stageLessonBadge = document.getElementById("stageLessonBadge");
  const stageLessonTitle = document.getElementById("stageLessonTitle");
  const stageLessonNotes = document.getElementById("stageLessonNotes");
  const stageLessonExercises = document.getElementById("stageLessonExercises");
  const btnCloseLessonStage = document.getElementById("btnCloseLessonStage");
  const btnCloseWhiteboard = document.getElementById("btnCloseWhiteboard");
  const btnWbClear = document.getElementById("btnWbClear");

  const videoGrid = document.getElementById("videoGrid");
  const classroomSidePanel = document.getElementById("classroomSidePanel");
  const participantsList = document.getElementById("participantsList");
  const waitingQueueSection = document.getElementById("waitingQueueSection");
  const waitingQueueCount = document.getElementById("waitingQueueCount");
  const waitingQueueList = document.getElementById("waitingQueueList");
  const hostParticipantBar = document.getElementById("hostParticipantBar");
  const chatMessages = document.getElementById("chatMessages");
  const chatTargetSelect = document.getElementById("chatTargetSelect");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");

  const hostTeachTools = document.getElementById("hostTeachTools");
  const studentTeachNotice = document.getElementById("studentTeachNotice");
  const hostLessonSelect = document.getElementById("hostLessonSelect");
  const activePollCard = document.getElementById("activePollCard");
  const btnClosePoll = document.getElementById("btnClosePoll");
  const pollQuestionDisplay = document.getElementById("pollQuestionDisplay");
  const pollOptionsDisplay = document.getElementById("pollOptionsDisplay");
  const pollMetaDisplay = document.getElementById("pollMetaDisplay");
  const floatingPollBanner = document.getElementById("floatingPollBanner");
  const floatingPollQuestion = document.getElementById("floatingPollQuestion");

  const lcToast = document.getElementById("lcToast");

  // Classroom Runtime State
  const state = {
    selfPeerId: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    roomCode: INITIAL_ROOM,
    roomTitle: INITIAL_TITLE || `S+ Live Class · ${INITIAL_ROOM}`,
    name: INITIAL_NAME || (INITIAL_ROLE === "host" ? "Chihab (Teacher)" : "Student"),
    role: INITIAL_ROLE,
    audioOn: false,
    videoOn: false,
    screenSharing: false,
    handRaised: false,
    layout: "gallery", // gallery | speaker
    sideTab: "participants",
    sidebarOpen: false,
    unreadChat: 0,
    joined: false,
    intentionallyLeft: false,

    localStream: null,
    screenStream: null,
    audioCtx: null,
    analyser: null,
    speaking: false,
    speakingLoopId: null,

    ws: null,
    wsReconnectTimer: null,
    peers: new Map(), // peerId -> peerInfo
    waiting: [],
    rtcPeers: new Map(), // peerId -> { pc, makingOffer, remoteStream }
    remoteStreams: new Map(), // peerId -> MediaStream

    spotlightPeerId: null,
    locked: false,
    waitingRoomEnabled: false,
    recording: false,
    mediaRecorder: null,
    recordedChunks: [],
    stageMode: "video", // video | whiteboard | lesson
    sharedLesson: null,
    activePoll: null,
    chat: [],
    strokes: [],
    hostName: "",
    startedAt: null,
    timerInterval: null,

    wbColor: "#3124a8",
    wbTool: "pen",
    wbWidth: 4.5,
    wbDrawing: false,
    wbCurrentStroke: null,

    availableLessons: []
  };

  function escapeHtml(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    if (!lcToast) return;
    lcToast.textContent = msg;
    lcToast.hidden = false;
    clearTimeout(lcToast._timer);
    lcToast._timer = setTimeout(() => {
      lcToast.hidden = true;
    }, 3200);
  }

  function getInitials(name) {
    const parts = String(name || "S+").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "S+";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function getStudentInviteUrl() {
    const u = new URL(window.location.href);
    u.searchParams.set("room", state.roomCode);
    u.searchParams.set("role", "student");
    u.searchParams.delete("name");
    u.searchParams.delete("embed");
    return u.toString();
  }

  async function copyInviteLink() {
    const url = getStudentInviteUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast("Student invite link copied!");
    } catch {
      const inp = document.getElementById("infoInviteUrl");
      if (inp) {
        inp.value = url;
        inp.select();
        document.execCommand?.("copy");
      }
      showToast(`Invite link ready: ${url}`);
    }
  }

  function loadLessonsFromStorage() {
    try {
      const raw = localStorage.getItem("splus_workspace_store_v1");
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed?.genius_lessons) ? parsed.genius_lessons : [];
    } catch {
      return [];
    }
  }

  function sendWs(payload) {
    if (state.ws && state.ws.readyState === WebSocket.OPEN) {
      state.ws.send(JSON.stringify(payload));
    }
  }

  // =========================================================
  // MEDIA DEVICES & GREEN ROOM SETUP
  // =========================================================
  async function populateDevices() {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const mics = devices.filter((d) => d.kind === "audioinput");
      const cams = devices.filter((d) => d.kind === "videoinput");

      if (selectMicDevice) {
        selectMicDevice.innerHTML = mics.length
          ? mics.map((m, idx) => `<option value="${escapeHtml(m.deviceId)}">${escapeHtml(m.label || `Microphone ${idx + 1}`)}</option>`).join("")
          : `<option value="">Default Microphone</option>`;
      }
      if (selectCamDevice) {
        selectCamDevice.innerHTML = cams.length
          ? cams.map((c, idx) => `<option value="${escapeHtml(c.deviceId)}">${escapeHtml(c.label || `Camera ${idx + 1}`)}</option>`).join("")
          : `<option value="">Default Camera</option>`;
      }
    } catch {
      // Ignore enumerate failure
    }
  }

  function stopAudioMeter() {
    if (state.speakingLoopId) {
      cancelAnimationFrame(state.speakingLoopId);
      state.speakingLoopId = null;
    }
    if (state.audioCtx) {
      try { state.audioCtx.close(); } catch {}
      state.audioCtx = null;
    }
    state.analyser = null;
  }

  function startAudioMeter(stream) {
    stopAudioMeter();
    if (!stream || !stream.getAudioTracks().length) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      const ctx = new AudioContextClass();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      state.audioCtx = ctx;
      state.analyser = analyser;

      const data = new Uint8Array(analyser.frequencyBinCount);
      let lastSpokenEmit = 0;

      const tick = () => {
        if (!state.analyser) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i += 1) sum += data[i];
        const avg = sum / data.length;
        const pct = Math.min(100, Math.round((avg / 64) * 100));

        if (previewAudioMeterFill) {
          previewAudioMeterFill.style.width = `${state.audioOn ? Math.max(5, pct) : 0}%`;
        }

        const nowSpeaking = state.audioOn && avg > 14;
        if (nowSpeaking !== state.speaking && Date.now() - lastSpokenEmit > 250) {
          state.speaking = nowSpeaking;
          lastSpokenEmit = Date.now();
          const selfTile = videoGrid?.querySelector(`[data-peer-tile="${state.selfPeerId}"]`);
          if (selfTile) selfTile.classList.toggle("is-speaking", state.speaking);
          if (state.joined) {
            sendWs({ type: "media:state", speaking: state.speaking });
          }
        }
        state.speakingLoopId = requestAnimationFrame(tick);
      };
      state.speakingLoopId = requestAnimationFrame(tick);
    } catch {
      // Ignore AudioContext blocks
    }
  }

  function generateRandomRoomCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let suffix = "";
    for (let i = 0; i < 6; i += 1) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    return `SPLUS-${suffix}`;
  }

  function updateDirectRoomLink() {
    const directBtn = document.getElementById("btnOpenDirectRoom");
    if (!directBtn) return;
    const u = new URL("/live-classroom.html", window.location.origin);
    u.searchParams.set("room", state.roomCode);
    u.searchParams.set("role", state.role);
    if (state.name) u.searchParams.set("name", state.name);
    if (state.roomTitle) u.searchParams.set("title", state.roomTitle);
    if (INITIAL_LESSON_ID) u.searchParams.set("lessonId", INITIAL_LESSON_ID);
    directBtn.href = u.toString();
    directBtn.hidden = window.self === window.top;
  }

  function withTimeout(promise, ms = 10000) {
    return Promise.race([
      promise,
      new Promise((_, reject) => {
        const err = new Error("Media permission timed out");
        err.name = "TimeoutError";
        setTimeout(() => reject(err), ms);
      })
    ]);
  }

  async function attachNewTracksToPeers() {
    if (!state.localStream) return;
    const audioTrack = state.localStream.getAudioTracks()[0] || null;
    const videoTrack = state.localStream.getVideoTracks()[0] || null;
    for (const { pc } of state.rtcPeers.values()) {
      const transceivers = pc.getTransceivers ? pc.getTransceivers() : [];
      const senders = pc.getSenders();
      if (audioTrack) {
        const audioTrans = transceivers.find((t) => (t.sender?.track?.kind || t.receiver?.track?.kind) === "audio");
        const audioSender = audioTrans?.sender || senders.find((s) => s.track?.kind === "audio");
        if (audioSender) {
          if (audioTrans && (audioTrans.direction === "recvonly" || audioTrans.direction === "inactive")) {
            try { audioTrans.direction = "sendrecv"; } catch {}
          }
          try { await audioSender.replaceTrack(audioTrack); } catch {}
        } else {
          try { pc.addTrack(audioTrack, state.localStream); } catch {}
        }
      }
      if (videoTrack && !state.screenSharing) {
        const videoTrans = transceivers.find((t) => (t.sender?.track?.kind || t.receiver?.track?.kind) === "video");
        const videoSender = videoTrans?.sender || senders.find((s) => s.track?.kind === "video");
        if (videoSender) {
          if (videoTrans && (videoTrans.direction === "recvonly" || videoTrans.direction === "inactive")) {
            try { videoTrans.direction = "sendrecv"; } catch {}
          }
          try { await videoSender.replaceTrack(videoTrack); } catch {}
        } else {
          try { pc.addTrack(videoTrack, state.localStream); } catch {}
        }
      }
    }
  }

  let mediaRequestInFlight = null;

  async function initLocalMedia(audioDeviceId = "", videoDeviceId = "", opts = {}) {
    if (mediaRequestInFlight) return mediaRequestInFlight;

    const fromGesture = Boolean(opts.fromGesture);
    const noticeBox = document.getElementById("grDeviceNoticeBox");
    const retryBtn = document.getElementById("btnRetryMedia");
    const directBtn = document.getElementById("btnOpenDirectRoom");
    updateDirectRoomLink();

    // Check browser Permissions-Policy (especially inside nested preview iframes)
    const policyAllowsMic = typeof document.permissionsPolicy?.allowsFeature === "function"
      ? document.permissionsPolicy.allowsFeature("microphone")
      : true;
    const policyAllowsCam = typeof document.permissionsPolicy?.allowsFeature === "function"
      ? document.permissionsPolicy.allowsFeature("camera")
      : true;

    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
      if (noticeBox) noticeBox.classList.add("is-warning");
      if (grDeviceNotice) {
        grDeviceNotice.textContent = "Camera/microphone access requires HTTPS or a dedicated browser tab. Click Open Dedicated Tab or join in Listen & View mode.";
      }
      if (directBtn) directBtn.hidden = false;
      updatePrejoinMediaUi();
      return;
    }

    if (!policyAllowsMic && !policyAllowsCam) {
      if (noticeBox) noticeBox.classList.add("is-warning");
      if (grDeviceNotice) {
        grDeviceNotice.textContent = "This embedded preview frame blocks camera & microphone permissions. Click Open Dedicated Tab to use your mic & camera, or join in Listen & Whiteboard mode.";
      }
      if (directBtn) directBtn.hidden = false;
      updatePrejoinMediaUi();
      return;
    }

    if (state.localStream) {
      state.localStream.getTracks().forEach((t) => t.stop());
      state.localStream = null;
    }

    const audioConstraint = audioDeviceId ? { deviceId: { ideal: audioDeviceId } } : true;
    const videoConstraint = videoDeviceId
      ? { deviceId: { ideal: videoDeviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }
      : { width: { ideal: 1280 }, height: { ideal: 720 } };

    if (retryBtn) retryBtn.textContent = "⏳ Requesting Permission…";

    const run = (async () => {
      let lastErr = null;
      let stream = null;
      const timeoutMs = fromGesture ? 15000 : 5000;

      // 1. Call getUserMedia IMMEDIATELY (zero prior await!) to preserve browser user activation
      try {
        stream = await withTimeout(
          navigator.mediaDevices.getUserMedia({ audio: audioConstraint, video: videoConstraint }),
          timeoutMs
        );
      } catch (err1) {
        lastErr = err1;
        if (err1?.name !== "NotAllowedError" && err1?.name !== "SecurityError" && err1?.name !== "TimeoutError") {
          // 2. Fallback to bare { audio: true, video: true }
          try {
            stream = await withTimeout(navigator.mediaDevices.getUserMedia({ audio: true, video: true }), timeoutMs);
          } catch (err2) {
            lastErr = err2;
          }
        }
        // 3. Try audio & video independently if combined failed (e.g. device only has mic or only has cam)
        if (!stream && lastErr?.name !== "TimeoutError") {
          const tracks = [];
          try {
            const aStream = await withTimeout(navigator.mediaDevices.getUserMedia({ audio: true }), 4000);
            tracks.push(...aStream.getAudioTracks());
          } catch (errA) {
            lastErr = errA;
          }
          try {
            const vStream = await withTimeout(navigator.mediaDevices.getUserMedia({ video: true }), 4000);
            tracks.push(...vStream.getVideoTracks());
          } catch (errV) {
            if (!lastErr) lastErr = errV;
          }
          if (tracks.length > 0) {
            stream = new MediaStream(tracks);
          }
        }
      }

      if (stream) {
        state.localStream = stream;
        state.audioOn = stream.getAudioTracks().length > 0;
        state.videoOn = stream.getVideoTracks().length > 0;
        if (noticeBox) noticeBox.classList.toggle("is-warning", !(state.audioOn && state.videoOn));
        if (retryBtn) retryBtn.textContent = "🔄 Re-check Mic & Cam";

        if (grDeviceNotice) {
          if (state.audioOn && state.videoOn) {
            grDeviceNotice.textContent = "Camera and microphone detected & ready. Adjust settings below and join.";
          } else if (state.audioOn) {
            grDeviceNotice.textContent = "Microphone ready (no camera detected or camera permission blocked).";
          } else {
            grDeviceNotice.textContent = "Camera ready (no microphone detected or mic permission blocked).";
          }
        }
        if (state.joined) {
          await attachNewTracksToPeers();
          sendWs({ type: "media:state", audioOn: state.audioOn, videoOn: state.videoOn });
          syncSelfPeerInfo();
        }
      } else {
        state.localStream = null;
        state.audioOn = false;
        state.videoOn = false;
        if (noticeBox) noticeBox.classList.add("is-warning");
        if (directBtn) directBtn.hidden = false;
        if (retryBtn) retryBtn.textContent = "🎥 Allow Mic & Camera";

        const errName = lastErr?.name || "";
        if (grDeviceNotice) {
          if (errName === "TimeoutError") {
            grDeviceNotice.textContent =
              "Waiting for browser mic/camera permission prompt. Click 'Allow Mic & Camera' below (or 'Open Dedicated Tab' if embedded frame blocks prompts).";
          } else if (errName === "NotAllowedError" || errName === "PermissionDeniedError" || errName === "SecurityError") {
            grDeviceNotice.textContent =
              window.self !== window.top
                ? "Embedded preview blocked mic & camera permissions. Click 'Open Dedicated Tab' to allow camera & mic, or join in Listen & Whiteboard mode."
                : "Mic & camera permission was denied. Allow camera & mic in your browser address bar, then click 'Allow Mic & Camera'.";
          } else if (errName === "NotReadableError" || errName === "TrackStartError") {
            grDeviceNotice.textContent =
              "Camera or microphone is currently used by another app. Close the other app and click 'Allow Mic & Camera'.";
          } else {
            grDeviceNotice.textContent =
              "No mic or camera detected here. Plug in a device and click 'Allow Mic & Camera', or click 'Open Dedicated Tab'.";
          }
        }
      }

      await populateDevices();
      if (state.localStream) {
        startAudioMeter(state.localStream);
      }
      updatePrejoinMediaUi();
      updateDockButtons();
    })();

    mediaRequestInFlight = run;
    try {
      await run;
    } finally {
      mediaRequestInFlight = null;
    }
  }

  function updatePrejoinMediaUi() {
    const hasVideoTrack = Boolean(state.localStream?.getVideoTracks().length);
    if (previewVideo) {
      previewVideo.srcObject = state.videoOn && hasVideoTrack ? state.localStream : null;
      previewVideo.hidden = !(state.videoOn && hasVideoTrack);
    }
    if (previewAvatar) {
      previewAvatar.hidden = state.videoOn && hasVideoTrack;
    }
    if (previewAvatarInitials) {
      previewAvatarInitials.textContent = getInitials(inputDisplayName?.value || state.name);
    }
    if (previewMediaStatus) {
      previewMediaStatus.textContent = state.localStream
        ? (state.videoOn ? "Camera active" : "Camera is off")
        : "Listen & View-only mode";
    }

    if (btnPreAudio) {
      btnPreAudio.classList.toggle("is-off", !state.audioOn);
      btnPreAudio.setAttribute("aria-pressed", String(state.audioOn));
      preAudioIcon.textContent = state.audioOn ? "🎙️" : "🔇";
      preAudioLabel.textContent = state.audioOn ? "Mic On" : "Muted";
    }
    if (btnPreVideo) {
      btnPreVideo.classList.toggle("is-off", !state.videoOn);
      btnPreVideo.setAttribute("aria-pressed", String(state.videoOn));
      preVideoIcon.textContent = state.videoOn ? "📹" : "🚫";
      preVideoLabel.textContent = state.videoOn ? "Cam On" : "Cam Off";
    }
  }

  function applyTrackEnabledState() {
    if (state.localStream) {
      state.localStream.getAudioTracks().forEach((t) => { t.enabled = state.audioOn; });
      state.localStream.getVideoTracks().forEach((t) => { t.enabled = state.videoOn; });
    }
    updatePrejoinMediaUi();
    updateDockButtons();
    renderVideoGrid();
  }

  async function toggleAudio() {
    if (!state.localStream?.getAudioTracks().length) {
      showToast("Requesting microphone permission…");
      await initLocalMedia(selectMicDevice?.value || "", selectCamDevice?.value || "", { fromGesture: true });
      if (!state.localStream?.getAudioTracks().length) {
        showToast("Mic blocked or unavailable — allow permission or open Dedicated Tab.");
      }
      return;
    }
    state.audioOn = !state.audioOn;
    applyTrackEnabledState();
    if (state.joined) {
      sendWs({ type: "media:state", audioOn: state.audioOn });
      syncSelfPeerInfo();
    }
  }

  async function toggleVideo() {
    if (!state.localStream?.getVideoTracks().length) {
      showToast("Requesting camera permission…");
      await initLocalMedia(selectMicDevice?.value || "", selectCamDevice?.value || "", { fromGesture: true });
      if (!state.localStream?.getVideoTracks().length) {
        showToast("Camera blocked or unavailable — allow permission or open Dedicated Tab.");
      }
      return;
    }
    state.videoOn = !state.videoOn;
    applyTrackEnabledState();
    if (state.joined) {
      sendWs({ type: "media:state", videoOn: state.videoOn });
      syncSelfPeerInfo();
    }
  }

  function syncSelfPeerInfo() {
    const self = state.peers.get(state.selfPeerId);
    if (self) {
      self.audioOn = state.audioOn;
      self.videoOn = state.videoOn;
      self.screenSharing = state.screenSharing;
      self.handRaised = state.handRaised;
      self.speaking = state.speaking;
    }
    renderParticipantsList();
    renderVideoGrid();
  }

  // =========================================================
  // WEBRTC PEER MESH & SCREEN SHARE
  // =========================================================
  function createRtcPeer(remotePeerId, initiate) {
    if (state.rtcPeers.has(remotePeerId)) {
      return state.rtcPeers.get(remotePeerId);
    }

    const pc = new RTCPeerConnection(RTC_CONFIG);
    const peerCtx = {
      pc,
      makingOffer: false,
      polite: state.selfPeerId > remotePeerId
    };
    state.rtcPeers.set(remotePeerId, peerCtx);

    const activeVideoTrack = state.screenSharing && state.screenStream?.getVideoTracks()[0]
      ? state.screenStream.getVideoTracks()[0]
      : state.localStream?.getVideoTracks()[0];
    const activeAudioTrack = state.localStream?.getAudioTracks()[0];

    if (activeAudioTrack) {
      pc.addTrack(activeAudioTrack, state.localStream);
    }
    if (activeVideoTrack) {
      pc.addTrack(activeVideoTrack, state.screenSharing && state.screenStream ? state.screenStream : state.localStream);
    }

    pc.onicecandidate = ({ candidate }) => {
      if (candidate) {
        sendWs({
          type: "webrtc:ice",
          toPeerId: remotePeerId,
          candidate
        });
      }
    };

    pc.onnegotiationneeded = async () => {
      try {
        peerCtx.makingOffer = true;
        await pc.setLocalDescription();
        sendWs({
          type: "webrtc:offer",
          toPeerId: remotePeerId,
          sdp: pc.localDescription
        });
      } catch (err) {
        console.warn("WebRTC negotiation warning:", err);
      } finally {
        peerCtx.makingOffer = false;
      }
    };

    pc.ontrack = (event) => {
      const stream = event.streams?.[0] || new MediaStream([event.track]);
      state.remoteStreams.set(remotePeerId, stream);
      renderVideoGrid();
      updatePresentationStage();
    };

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === "failed" || pc.connectionState === "closed") {
        // Keep participant UI clean
      }
    };

    if (initiate && !activeAudioTrack && !activeVideoTrack) {
      // Receive-only transceiver so listener can receive remote video/audio cleanly
      try {
        pc.addTransceiver("audio", { direction: "recvonly" });
        pc.addTransceiver("video", { direction: "recvonly" });
      } catch {}
    }

    return peerCtx;
  }

  function closeRtcPeer(remotePeerId) {
    const ctx = state.rtcPeers.get(remotePeerId);
    if (ctx) {
      try { ctx.pc.close(); } catch {}
      state.rtcPeers.delete(remotePeerId);
    }
    state.remoteStreams.delete(remotePeerId);
  }

  async function handleWebRtcSignal(msg) {
    const fromId = msg.fromPeerId;
    if (!fromId) return;
    const ctx = createRtcPeer(fromId, false);
    const { pc } = ctx;

    try {
      if (msg.type === "webrtc:offer" || msg.type === "webrtc:answer") {
        const description = msg.sdp;
        const offerCollision = description.type === "offer" && (ctx.makingOffer || pc.signalingState !== "stable");
        if (offerCollision && !ctx.polite) {
          return;
        }
        await pc.setRemoteDescription(description);
        if (description.type === "offer") {
          await pc.setLocalDescription();
          sendWs({
            type: "webrtc:answer",
            toPeerId: fromId,
            sdp: pc.localDescription
          });
        }
      } else if (msg.type === "webrtc:ice" && msg.candidate) {
        try {
          await pc.addIceCandidate(msg.candidate);
        } catch {
          // Ignore late ICE candidates
        }
      }
    } catch (err) {
      console.warn("Signal handling error:", err);
    }
  }

  async function toggleScreenShare() {
    if (state.screenSharing) {
      stopScreenShare();
      return;
    }
    if (!navigator.mediaDevices?.getDisplayMedia) {
      showToast("Screen sharing is not supported in this browser.");
      return;
    }
    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      state.screenStream = displayStream;
      state.screenSharing = true;

      const screenTrack = displayStream.getVideoTracks()[0];
      if (screenTrack) {
        screenTrack.onended = () => stopScreenShare();
        for (const { pc } of state.rtcPeers.values()) {
          const sender = pc.getSenders().find((s) => s.track && s.track.kind === "video");
          if (sender) {
            await sender.replaceTrack(screenTrack);
          } else {
            pc.addTrack(screenTrack, displayStream);
          }
        }
      }

      sendWs({ type: "media:state", screenSharing: true });
      syncSelfPeerInfo();
      updateDockButtons();
      updatePresentationStage();
      showToast("Screen sharing started.");
    } catch {
      showToast("Screen share was cancelled.");
    }
  }

  async function stopScreenShare() {
    if (!state.screenSharing) return;
    if (state.screenStream) {
      state.screenStream.getTracks().forEach((t) => t.stop());
      state.screenStream = null;
    }
    state.screenSharing = false;

    const camTrack = state.localStream?.getVideoTracks()[0] || null;
    for (const { pc } of state.rtcPeers.values()) {
      const sender = pc.getSenders().find((s) => s.track && s.track.kind === "video");
      if (sender) {
        try { await sender.replaceTrack(camTrack); } catch {}
      }
    }

    sendWs({ type: "media:state", screenSharing: false });
    syncSelfPeerInfo();
    updateDockButtons();
    updatePresentationStage();
    showToast("Screen sharing stopped.");
  }

  // =========================================================
  // RECORDING (REAL MediaRecorder Capture)
  // =========================================================
  async function toggleRecording() {
    if (state.role !== "host") {
      showToast("Only the teacher/host can record the live class.");
      return;
    }
    if (state.recording) {
      if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") {
        state.mediaRecorder.stop();
      }
      state.recording = false;
      sendWs({ type: "host:recording", recording: false });
      updateHeaderBadges();
      updateDockButtons();
      return;
    }

    // Attempt to capture display + audio or local stream into downloadable WebM
    let captureStream = state.screenStream || state.localStream;
    if (!captureStream && navigator.mediaDevices?.getDisplayMedia) {
      try {
        captureStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
      } catch {
        captureStream = null;
      }
    }

    if (captureStream && typeof MediaRecorder !== "undefined") {
      try {
        state.recordedChunks = [];
        const recorder = new MediaRecorder(captureStream);
        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) state.recordedChunks.push(ev.data);
        };
        recorder.onstop = () => {
          if (state.recordedChunks.length > 0) {
            const blob = new Blob(state.recordedChunks, { type: "video/webm" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${state.roomCode}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}.webm`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 5000);
            showToast("Class recording saved as WebM!");
          }
        };
        recorder.start(1000);
        state.mediaRecorder = recorder;
      } catch {
        state.mediaRecorder = null;
      }
    }

    state.recording = true;
    sendWs({ type: "host:recording", recording: true });
    updateHeaderBadges();
    updateDockButtons();
    showToast("Recording started.");
  }

  // =========================================================
  // WEBSOCKET CONNECTION & ROOM SYNC
  // =========================================================
  function setJoinButtonState(joining) {
    const btn = document.getElementById("btnJoinRoom");
    if (!btn) return;
    btn.disabled = joining;
    btn.textContent = joining ? "Joining Class…" : "Join Live Class";
  }

  function connectAndJoin() {
    clearTimeout(state.wsReconnectTimer);
    if (state.ws && (state.ws.readyState === WebSocket.OPEN || state.ws.readyState === WebSocket.CONNECTING)) {
      try { state.ws.close(); } catch {}
    }

    setJoinButtonState(true);
    const wsProto = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${wsProto}//${window.location.host}/ws/classroom`;
    let ws;
    try {
      ws = new WebSocket(wsUrl);
    } catch {
      setJoinButtonState(false);
      showToast("Unable to open live classroom connection.");
      return;
    }
    state.ws = ws;

    const connBadge = document.getElementById("wsConnBadge");
    if (connBadge) {
      connBadge.textContent = "● Connecting";
      connBadge.classList.add("is-reconnecting");
    }

    ws.onopen = () => {
      if (connBadge) {
        connBadge.textContent = "● Live";
        connBadge.classList.remove("is-reconnecting");
      }

      let initialLesson = null;
      if (INITIAL_LESSON_ID && state.role === "host") {
        initialLesson = state.availableLessons.find((l) => l.id === INITIAL_LESSON_ID) || null;
      }

      sendWs({
        type: "room:join",
        roomCode: state.roomCode,
        roomTitle: state.roomTitle,
        peerId: state.selfPeerId,
        name: state.name,
        role: state.role,
        audioOn: state.audioOn,
        videoOn: state.videoOn,
        lesson: initialLesson
      });
    };

    ws.onmessage = (event) => {
      let msg = null;
      try { msg = JSON.parse(event.data); } catch { return; }
      if (!msg || !msg.type) return;
      handleWsMessage(msg);
    };

    ws.onerror = () => {
      setJoinButtonState(false);
      if (!state.joined) {
        showToast("Could not connect to live classroom server.");
      }
    };

    ws.onclose = () => {
      setJoinButtonState(false);
      if (state.intentionallyLeft) return;
      if (connBadge) {
        connBadge.textContent = "● Reconnecting…";
        connBadge.classList.add("is-reconnecting");
      }
      state.wsReconnectTimer = setTimeout(() => {
        if (!state.intentionallyLeft && state.joined) {
          connectAndJoin();
        }
      }, 2000);
    };
  }

  function handleWsMessage(msg) {
    switch (msg.type) {
      case "room:waiting": {
        setJoinButtonState(false);
        greenRoomView.hidden = true;
        meetingRoomView.hidden = true;
        endedRoomView.hidden = true;
        waitingRoomView.hidden = false;
        document.getElementById("waitingRoomDesc").textContent =
          `You are waiting to enter "${msg.title || state.roomCode}". Your teacher will admit you shortly.`;
        break;
      }

      case "room:init": {
        setJoinButtonState(false);
        const room = msg.room;
        state.joined = true;
        state.roomCode = room.code;
        state.roomTitle = room.title;
        state.hostName = room.hostName || "S+ Teacher";
        state.startedAt = room.startedAt || Date.now();
        state.locked = Boolean(room.locked);
        state.waitingRoomEnabled = Boolean(room.waitingRoomEnabled);
        state.recording = Boolean(room.recording);
        state.spotlightPeerId = room.spotlightPeerId || null;
        state.stageMode = room.stageMode || "video";
        state.sharedLesson = room.sharedLesson || null;
        state.activePoll = room.activePoll || null;
        state.chat = Array.isArray(room.chat) ? room.chat : [];
        state.strokes = Array.isArray(room.strokes) ? room.strokes : [];
        state.waiting = Array.isArray(room.waiting) ? room.waiting : [];

        state.peers.clear();
        (room.peers || []).forEach((p) => state.peers.set(p.peerId, p));

        greenRoomView.hidden = true;
        waitingRoomView.hidden = true;
        endedRoomView.hidden = true;
        meetingRoomView.hidden = false;

        setupHostUiVisibility();
        updateHeaderBadges();
        updateDockButtons();
        renderParticipantsList();
        renderChatMessages();
        renderPollUi();
        renderVideoGrid();
        updatePresentationStage();
        redrawWhiteboard();
        startMeetingTimer();

        // Initiate WebRTC connections to existing peers deterministically
        for (const p of room.peers || []) {
          if (p.peerId !== state.selfPeerId) {
            createRtcPeer(p.peerId, state.selfPeerId < p.peerId);
          }
        }
        break;
      }

      case "peer:joined": {
        const peer = msg.peer;
        if (!peer) return;
        state.peers.set(peer.peerId, peer);
        renderParticipantsList();
        renderVideoGrid();
        updateDockButtons();
        if (peer.peerId !== state.selfPeerId) {
          createRtcPeer(peer.peerId, state.selfPeerId < peer.peerId);
          showToast(`${peer.name} joined the classroom.`);
        }
        break;
      }

      case "peer:updated": {
        const peer = msg.peer;
        if (!peer) return;
        state.peers.set(peer.peerId, peer);
        renderParticipantsList();
        renderVideoGrid();
        updatePresentationStage();
        break;
      }

      case "peer:left": {
        const peerId = msg.peerId;
        const leftPeer = state.peers.get(peerId);
        state.peers.delete(peerId);
        closeRtcPeer(peerId);
        if (state.spotlightPeerId === peerId) state.spotlightPeerId = null;
        renderParticipantsList();
        renderVideoGrid();
        updatePresentationStage();
        updateDockButtons();
        if (leftPeer) showToast(`${leftPeer.name} left the class.`);
        break;
      }

      case "waiting:update": {
        state.waiting = Array.isArray(msg.waiting) ? msg.waiting : [];
        renderParticipantsList();
        updateDockButtons();
        if (state.waiting.length > 0 && state.role === "host") {
          showToast(`${state.waiting[0].name} is in the Waiting Room.`);
        }
        break;
      }

      case "webrtc:offer":
      case "webrtc:answer":
      case "webrtc:ice":
        handleWebRtcSignal(msg);
        break;

      case "host:force-mute": {
        if (state.audioOn) {
          state.audioOn = false;
          applyTrackEnabledState();
          showToast("The teacher muted your microphone.");
        }
        break;
      }

      case "room:settings": {
        state.spotlightPeerId = msg.spotlightPeerId || null;
        state.locked = Boolean(msg.locked);
        state.waitingRoomEnabled = Boolean(msg.waitingRoomEnabled);
        state.recording = Boolean(msg.recording);
        updateHeaderBadges();
        renderParticipantsList();
        renderVideoGrid();
        break;
      }

      case "reaction:burst": {
        triggerReactionOnTile(msg.peerId, msg.emoji);
        break;
      }

      case "chat:message": {
        const m = msg.message;
        if (!m || state.chat.some((x) => x.id === m.id)) break;
        state.chat.push(m);
        if (!state.sidebarOpen || state.sideTab !== "chat") {
          state.unreadChat += 1;
          updateDockButtons();
        }
        renderChatMessages();
        break;
      }

      case "wb:stroke": {
        if (msg.stroke && !state.strokes.some((s) => s.id === msg.stroke.id)) {
          state.strokes.push(msg.stroke);
          drawStrokeOnCanvas(msg.stroke);
        }
        break;
      }

      case "wb:sync": {
        state.strokes = Array.isArray(msg.strokes) ? msg.strokes : [];
        redrawWhiteboard();
        break;
      }

      case "stage:updated": {
        state.stageMode = msg.stageMode || "video";
        updatePresentationStage();
        updateDockButtons();
        break;
      }

      case "lesson:updated": {
        state.sharedLesson = msg.sharedLesson || null;
        state.stageMode = msg.stageMode || "video";
        updatePresentationStage();
        updateDockButtons();
        if (state.sharedLesson) {
          showToast(`Teacher projected: ${state.sharedLesson.title}`);
        }
        break;
      }

      case "poll:updated": {
        state.activePoll = msg.poll || null;
        renderPollUi();
        if (state.activePoll && !state.activePoll.closed && (!state.sidebarOpen || state.sideTab !== "teach")) {
          floatingPollBanner.hidden = false;
          floatingPollQuestion.textContent = state.activePoll.question;
        }
        break;
      }

      case "room:rejected":
      case "room:ended": {
        leaveSessionCleanly(false, msg.reason || "Session ended.");
        break;
      }

      default:
        break;
    }
  }

  // =========================================================
  // RENDERING: HEADER, VIDEO GRID, PARTICIPANTS, CHAT, STAGE
  // =========================================================
  function setupHostUiVisibility() {
    const isHost = state.role === "host";
    document.getElementById("btnDockSecurity").hidden = !isHost;
    document.getElementById("tabSecurityBtn").hidden = !isHost;
    hostParticipantBar.hidden = !isHost;
    hostTeachTools.hidden = !isHost;
    studentTeachNotice.hidden = isHost;
    btnCloseLessonStage.hidden = !isHost;
    btnCloseWhiteboard.hidden = !isHost;
    btnWbClear.hidden = !isHost;
    btnClosePoll.hidden = !isHost;
    document.getElementById("btnLeaveOrEnd").textContent = isHost ? "End / Leave" : "Leave";
  }

  function updateHeaderBadges() {
    document.getElementById("topRoomTitle").textContent = state.roomTitle;
    document.getElementById("topRoomCode").textContent = state.roomCode;
    document.getElementById("infoRoomCode").textContent = state.roomCode;
    document.getElementById("infoHostName").textContent = state.hostName || "S+ Teacher";
    document.getElementById("infoInviteUrl").value = getStudentInviteUrl();
    document.getElementById("recIndicator").hidden = !state.recording;
    document.getElementById("lockIndicator").hidden = !state.locked;

    const chkLock = document.getElementById("chkLockRoom");
    const chkWait = document.getElementById("chkWaitingRoom");
    if (chkLock) chkLock.checked = state.locked;
    if (chkWait) chkWait.checked = state.waitingRoomEnabled;
  }

  function updateDockButtons() {
    const btnAudio = document.getElementById("btnToggleAudio");
    const btnVideo = document.getElementById("btnToggleVideo");
    const btnScreen = document.getElementById("btnToggleScreen");
    const btnWb = document.getElementById("btnToggleWhiteboard");
    const btnRec = document.getElementById("btnToggleRecord");
    const btnHand = document.getElementById("btnToggleHand");

    btnAudio.classList.toggle("is-off", !state.audioOn);
    document.getElementById("dockAudioIcon").textContent = state.audioOn ? "🎙️" : "🔇";
    document.getElementById("dockAudioLbl").textContent = state.audioOn ? "Mute" : "Unmute";

    btnVideo.classList.toggle("is-off", !state.videoOn);
    document.getElementById("dockVideoIcon").textContent = state.videoOn ? "📹" : "🚫";
    document.getElementById("dockVideoLbl").textContent = state.videoOn ? "Stop Video" : "Start Video";

    btnScreen.classList.toggle("is-active", state.screenSharing);
    document.getElementById("dockScreenLbl").textContent = state.screenSharing ? "Stop Share" : "Share Screen";

    btnWb.classList.toggle("is-active", state.stageMode === "whiteboard");
    btnRec.classList.toggle("is-active", state.recording);
    document.getElementById("dockRecordLbl").textContent = state.recording ? "Stop Rec" : "Record";

    if (btnHand) {
      btnHand.textContent = state.handRaised ? "✋ Lower Hand" : "✋ Raise Hand";
    }

    document.getElementById("participantsCountBadge").textContent = String(Math.max(1, state.peers.size));
    const waitBadge = document.getElementById("waitingCountBadge");
    waitBadge.hidden = !(state.role === "host" && state.waiting.length > 0);
    waitBadge.textContent = String(state.waiting.length);

    const chatBadge = document.getElementById("chatUnreadBadge");
    chatBadge.hidden = state.unreadChat <= 0;
    chatBadge.textContent = String(state.unreadChat);
  }

  function startMeetingTimer() {
    clearInterval(state.timerInterval);
    const el = document.getElementById("meetingTimer");
    const update = () => {
      if (!state.startedAt || !el) return;
      const secs = Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000));
      const h = Math.floor(secs / 3600);
      const m = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
      const s = String(secs % 60).padStart(2, "0");
      el.textContent = h > 0 ? `${h}:${m}:${s}` : `${m}:${s}`;
    };
    update();
    state.timerInterval = setInterval(update, 1000);
  }

  function renderVideoGrid() {
    if (!videoGrid) return;
    const allPeers = Array.from(state.peers.values());
    const hasPresentation = !stagePresentationArea.hidden;

    videoGrid.classList.toggle("is-single", !hasPresentation && allPeers.length <= 1);
    videoGrid.classList.toggle("is-filmstrip", hasPresentation);
    videoGrid.classList.toggle("is-speaker-mode", !hasPresentation && state.layout === "speaker");

    const ordered = [...allPeers].sort((a, b) => {
      if (a.peerId === state.spotlightPeerId) return -1;
      if (b.peerId === state.spotlightPeerId) return 1;
      if (a.role === "host" && b.role !== "host") return -1;
      if (b.role === "host" && a.role !== "host") return 1;
      return (a.joinedAt || 0) - (b.joinedAt || 0);
    });

    const seenIds = new Set();

    ordered.forEach((peer) => {
      seenIds.add(peer.peerId);
      const isSelf = peer.peerId === state.selfPeerId;
      let tile = videoGrid.querySelector(`[data-peer-tile="${peer.peerId}"]`);
      if (!tile) {
        tile = document.createElement("div");
        tile.className = "lc-tile";
        tile.dataset.peerTile = peer.peerId;
        tile.innerHTML = `
          <video autoplay playsinline ${isSelf ? "muted" : ""}></video>
          <div class="lc-tile-avatar">
            <div class="lc-tile-avatar-badge"></div>
          </div>
          <div class="lc-hand-pill" hidden>✋ Hand Raised</div>
          <div class="lc-tile-footer">
            <div class="lc-tile-nameplate">
              <span class="lc-tile-mic">🎙️</span>
              <span class="lc-tile-name"></span>
              <span class="lc-role-tag" hidden>HOST</span>
            </div>
            <button type="button" class="lc-pin-btn" data-pin-peer="${escapeHtml(peer.peerId)}">Pin</button>
          </div>
        `;
        videoGrid.appendChild(tile);
      }

      tile.classList.toggle("is-self", isSelf);
      tile.classList.toggle("is-speaking", Boolean(peer.speaking));
      tile.classList.toggle("is-spotlight", peer.peerId === state.spotlightPeerId);

      const videoEl = tile.querySelector("video");
      const avatarEl = tile.querySelector(".lc-tile-avatar");
      const badgeEl = tile.querySelector(".lc-tile-avatar-badge");
      const nameEl = tile.querySelector(".lc-tile-name");
      const roleEl = tile.querySelector(".lc-role-tag");
      const micEl = tile.querySelector(".lc-tile-mic");
      const handEl = tile.querySelector(".lc-hand-pill");
      const pinBtn = tile.querySelector(".lc-pin-btn");

      badgeEl.textContent = getInitials(peer.name);
      nameEl.textContent = isSelf ? `${peer.name} (You)` : peer.name;
      roleEl.hidden = peer.role !== "host";
      micEl.textContent = peer.audioOn ? "🎙️" : "🔇";
      handEl.hidden = !peer.handRaised;
      if (pinBtn) {
        pinBtn.hidden = state.role !== "host";
        pinBtn.textContent = state.spotlightPeerId === peer.peerId ? "Unpin" : "Spotlight";
      }

      const stream = isSelf ? state.localStream : state.remoteStreams.get(peer.peerId);
      const showVideo = Boolean(stream && stream.getVideoTracks().length > 0 && peer.videoOn);
      if (showVideo) {
        if (videoEl.srcObject !== stream) videoEl.srcObject = stream;
        videoEl.hidden = false;
        avatarEl.hidden = true;
      } else {
        videoEl.hidden = true;
        avatarEl.hidden = false;
        // Still attach audio-only stream so student hears teacher
        if (!isSelf && stream && videoEl.srcObject !== stream) {
          videoEl.srcObject = stream;
        }
      }
    });

    // Remove departed peer tiles
    videoGrid.querySelectorAll("[data-peer-tile]").forEach((tile) => {
      if (!seenIds.has(tile.dataset.peerTile)) {
        tile.remove();
      }
    });
  }

  function updatePresentationStage() {
    const allPeers = Array.from(state.peers.values());
    const sharer = allPeers.find((p) => p.screenSharing);

    const showScreen = Boolean(sharer);
    const showWb = !showScreen && state.stageMode === "whiteboard";
    const showLesson = !showScreen && !showWb && state.stageMode === "lesson" && Boolean(state.sharedLesson);
    const anyPresentation = showScreen || showWb || showLesson;

    stagePresentationArea.hidden = !anyPresentation;
    stageColumn.classList.toggle("has-presentation", anyPresentation);

    screenShareStage.hidden = !showScreen;
    whiteboardStage.hidden = !showWb;
    lessonStage.hidden = !showLesson;

    if (showScreen && sharer) {
      const isSelfSharing = sharer.peerId === state.selfPeerId;
      screenShareLabel.textContent = isSelfSharing ? "🖥️ You are sharing your screen" : `🖥️ ${sharer.name} is sharing screen`;
      btnStopScreenStage.hidden = !isSelfSharing;
      const stream = isSelfSharing ? state.screenStream : state.remoteStreams.get(sharer.peerId);
      if (stream && screenShareVideo.srcObject !== stream) {
        screenShareVideo.srcObject = stream;
      }
    } else {
      screenShareVideo.srcObject = null;
    }

    if (showWb) {
      resizeWhiteboardCanvas();
    }

    if (showLesson && state.sharedLesson) {
      renderLessonStage(state.sharedLesson);
    }

    renderVideoGrid();
  }

  function renderLessonStage(lesson) {
    stageLessonBadge.textContent = `${lesson.level || "B1"}${lesson.track ? ` · ${lesson.track}` : ""}`;
    stageLessonTitle.textContent = lesson.title || "S+ Live Lesson";
    stageLessonNotes.textContent = lesson.notes || "Follow along live with your S+ English Academy teacher.";

    const exercises = Array.isArray(lesson.exercises) ? lesson.exercises : [];
    stageLessonExercises.innerHTML = exercises.map((ex, idx) => {
      const canPoll = state.role === "host" && (ex.type === "Multiple Choice" || ex.type === "Fill in the Blank");
      return `
        <div class="lc-stage-ex-card">
          <div>
            <div class="lc-stage-ex-type">${escapeHtml(ex.type)}</div>
            <div class="lc-stage-ex-prompt">${escapeHtml(ex.prompt)}</div>
          </div>
          ${canPoll ? `<button type="button" class="lc-btn-sm" data-launch-ex-poll="${idx}">Launch Live Poll</button>` : ""}
        </div>
      `;
    }).join("") || `<div class="lc-muted-text" style="color:#64748b;">Use the shared whiteboard or chat to practice this topic live.</div>`;
  }

  function renderParticipantsList() {
    if (!participantsList) return;
    const isHost = state.role === "host";
    waitingQueueSection.hidden = !(isHost && state.waiting.length > 0);
    waitingQueueCount.textContent = String(state.waiting.length);
    waitingQueueList.innerHTML = state.waiting.map((w) => `
      <div class="lc-waiting-row">
        <span>${escapeHtml(w.name)}</span>
        <div class="lc-part-actions">
          <button type="button" class="lc-btn-xs" data-admit-peer="${escapeHtml(w.peerId)}">Admit</button>
          <button type="button" class="lc-btn-xs" data-deny-peer="${escapeHtml(w.peerId)}">Deny</button>
        </div>
      </div>
    `).join("");

    const peers = Array.from(state.peers.values());
    participantsList.innerHTML = peers.map((p) => {
      const isSelf = p.peerId === state.selfPeerId;
      return `
        <div class="lc-participant-row">
          <div>
            <strong>${escapeHtml(p.name)}</strong>${isSelf ? " (You)" : ""}
            ${p.role === "host" ? `<span class="lc-role-tag" style="margin-left:5px;">Host</span>` : ""}
            ${p.handRaised ? `<span title="Hand raised"> ✋</span>` : ""}
          </div>
          <div class="lc-part-actions">
            <span>${p.audioOn ? "🎙️" : "🔇"}</span>
            <span>${p.videoOn ? "📹" : "🚫"}</span>
            ${isHost && !isSelf ? `
              <button type="button" class="lc-btn-xs" data-mute-peer="${escapeHtml(p.peerId)}" title="Mute participant">Mute</button>
              <button type="button" class="lc-btn-xs" data-remove-peer="${escapeHtml(p.peerId)}" title="Remove">×</button>
            ` : ""}
          </div>
        </div>
      `;
    }).join("");

    // Refresh DM chat targets
    if (chatTargetSelect) {
      const prevVal = chatTargetSelect.value;
      const otherPeers = peers.filter((p) => p.peerId !== state.selfPeerId);
      chatTargetSelect.innerHTML = `<option value="">Everyone</option>` +
        otherPeers.map((p) => `<option value="${escapeHtml(p.peerId)}">${escapeHtml(p.name)} (DM)</option>`).join("");
      if (otherPeers.some((p) => p.peerId === prevVal)) {
        chatTargetSelect.value = prevVal;
      }
    }
  }

  function renderChatMessages() {
    if (!chatMessages) return;
    if (!state.chat.length) {
      chatMessages.innerHTML = `<div class="lc-muted-text" style="text-align:center;margin-top:20px;">Say hello to the class! Messages sync in real time.</div>`;
      return;
    }
    chatMessages.innerHTML = state.chat.map((m) => {
      const timeStr = new Date(m.ts || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const dmTag = m.targetPeerId ? ` · Private DM` : "";
      return `
        <div class="lc-chat-msg ${m.targetPeerId ? "is-dm" : ""}">
          <div class="lc-chat-meta">
            <span><strong>${escapeHtml(m.fromName)}</strong>${m.fromRole === "host" ? " (Host)" : ""}${dmTag}</span>
            <span>${escapeHtml(timeStr)}</span>
          </div>
          <div>${escapeHtml(m.text)}</div>
        </div>
      `;
    }).join("");
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function renderPollUi() {
    const poll = state.activePoll;
    if (!poll) {
      activePollCard.hidden = true;
      floatingPollBanner.hidden = true;
      return;
    }
    activePollCard.hidden = false;
    pollQuestionDisplay.textContent = poll.question;
    const votesMap = poll.votes || {};
    const totalVotes = Object.keys(votesMap).length;
    const myVote = votesMap[state.selfPeerId];

    pollOptionsDisplay.innerHTML = poll.options.map((opt) => {
      const count = Object.values(votesMap).filter((v) => v === opt.idx).length;
      const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
      const isVoted = myVote === opt.idx;
      const isCorrectReveal = poll.closed && poll.correctIdx === opt.idx;
      return `
        <button type="button" class="lc-poll-opt-btn ${isVoted ? "is-voted" : ""}" data-vote-idx="${opt.idx}" ${poll.closed ? "disabled" : ""}>
          <div class="lc-poll-opt-bar" style="width:${pct}%"></div>
          <span>${isCorrectReveal ? "✅ " : ""}${escapeHtml(opt.text)}</span>
          <span>${pct}% (${count})</span>
        </button>
      `;
    }).join("");

    pollMetaDisplay.textContent = poll.closed
      ? `Poll closed · ${totalVotes} total vote${totalVotes === 1 ? "" : "s"}`
      : `Live · ${totalVotes} vote${totalVotes === 1 ? "" : "s"} recorded`;
  }

  function triggerReactionOnTile(peerId, emoji) {
    const tile = videoGrid?.querySelector(`[data-peer-tile="${peerId}"]`);
    if (!tile) return;
    const el = document.createElement("div");
    el.className = "lc-reaction-float";
    el.textContent = emoji;
    tile.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  function openSidebarTab(tabName) {
    state.sideTab = tabName;
    state.sidebarOpen = true;
    classroomSidePanel.hidden = false;
    if (tabName === "chat") {
      state.unreadChat = 0;
      updateDockButtons();
    }
    document.querySelectorAll("[data-side-tab]").forEach((b) => {
      b.classList.toggle("active", b.dataset.sideTab === tabName);
    });
    document.querySelectorAll("[data-side-panel]").forEach((p) => {
      p.hidden = p.dataset.sidePanel !== tabName;
    });
  }

  // =========================================================
  // SYNCED INTERACTIVE WHITEBOARD
  // =========================================================
  function resizeWhiteboardCanvas() {
    if (!whiteboardCanvas || whiteboardStage.hidden) return;
    const rect = whiteboardCanvas.parentElement.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    whiteboardCanvas.width = Math.floor(rect.width);
    whiteboardCanvas.height = Math.floor(rect.height);
    redrawWhiteboard();
  }

  function drawStrokeOnCanvas(stroke) {
    if (!whiteboardCanvas || !stroke?.points?.length) return;
    const ctx = whiteboardCanvas.getContext("2d");
    const w = whiteboardCanvas.width;
    const h = whiteboardCanvas.height;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = stroke.tool === "eraser" ? "#ffffff" : (stroke.color || "#3124a8");
    ctx.lineWidth = stroke.tool === "eraser" ? Math.max(16, (stroke.width || 4.5) * 3) : (stroke.width || 4.5);
    ctx.beginPath();
    stroke.points.forEach((pt, idx) => {
      const px = pt.x * w;
      const py = pt.y * h;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    if (stroke.points.length === 1) {
      const p0 = stroke.points[0];
      ctx.lineTo(p0.x * w + 0.1, p0.y * h + 0.1);
    }
    ctx.stroke();
    ctx.restore();
  }

  function redrawWhiteboard() {
    if (!whiteboardCanvas) return;
    const ctx = whiteboardCanvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, whiteboardCanvas.width, whiteboardCanvas.height);
    state.strokes.forEach(drawStrokeOnCanvas);
  }

  function initWhiteboardEvents() {
    if (!whiteboardCanvas) return;
    const getNormPos = (ev) => {
      const rect = whiteboardCanvas.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width)));
      const y = Math.max(0, Math.min(1, (ev.clientY - rect.top) / Math.max(1, rect.height)));
      return { x, y };
    };

    whiteboardCanvas.addEventListener("pointerdown", (ev) => {
      whiteboardCanvas.setPointerCapture?.(ev.pointerId);
      state.wbDrawing = true;
      state.wbCurrentStroke = {
        id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        authorId: state.selfPeerId,
        color: state.wbColor,
        tool: state.wbTool,
        width: state.wbWidth,
        points: [getNormPos(ev)]
      };
      drawStrokeOnCanvas(state.wbCurrentStroke);
    });

    whiteboardCanvas.addEventListener("pointermove", (ev) => {
      if (!state.wbDrawing || !state.wbCurrentStroke) return;
      state.wbCurrentStroke.points.push(getNormPos(ev));
      drawStrokeOnCanvas(state.wbCurrentStroke);
    });

    const finishStroke = () => {
      if (!state.wbDrawing || !state.wbCurrentStroke) return;
      state.wbDrawing = false;
      const finished = state.wbCurrentStroke;
      state.wbCurrentStroke = null;
      state.strokes.push(finished);
      sendWs({ type: "wb:stroke", stroke: finished });
    };

    whiteboardCanvas.addEventListener("pointerup", finishStroke);
    whiteboardCanvas.addEventListener("pointercancel", finishStroke);
    window.addEventListener("resize", resizeWhiteboardCanvas);
  }

  // =========================================================
  // LEAVE / EXIT HANDLING
  // =========================================================
  function leaveSessionCleanly(endForAll = false, reasonText = "You left the live classroom.") {
    state.intentionallyLeft = true;
    clearInterval(state.timerInterval);
    clearTimeout(state.wsReconnectTimer);

    if (endForAll && state.role === "host") {
      sendWs({ type: "host:end" });
    }
    if (state.ws) {
      try { state.ws.close(); } catch {}
      state.ws = null;
    }
    for (const peerId of Array.from(state.rtcPeers.keys())) {
      closeRtcPeer(peerId);
    }
    if (state.screenStream) {
      state.screenStream.getTracks().forEach((t) => t.stop());
      state.screenStream = null;
    }
    if (state.mediaRecorder && state.mediaRecorder.state !== "inactive") {
      try { state.mediaRecorder.stop(); } catch {}
    }

    state.joined = false;
    meetingRoomView.hidden = true;
    waitingRoomView.hidden = true;
    greenRoomView.hidden = true;
    endedRoomView.hidden = false;
    document.getElementById("endedTitle").textContent = endForAll ? "Class Ended for All" : "Classroom Session Ended";
    document.getElementById("endedMessage").textContent = reasonText;

    if (IS_EMBED && window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "splus:live-classroom-closed", roomCode: state.roomCode }, "*");
    }
  }

  // =========================================================
  // EXERCISE -> POLL PARSER HELPER
  // =========================================================
  function parseExerciseForPoll(ex) {
    const raw = String(ex.answer || "");
    const parts = raw.split("->");
    const optRaw = (parts[0] || "").trim();
    const ansPart = (parts[1] || "").replace(/Answer\s*:/i, "").trim();

    if (optRaw.includes("|")) {
      const options = optRaw.split("|").map((s) => s.trim()).filter(Boolean);
      const correctIdx = options.findIndex((o) => o.toLowerCase() === ansPart.toLowerCase());
      return { question: ex.prompt, options, correctIdx: correctIdx >= 0 ? correctIdx : null };
    }
    const regex = /([A-Da-d])\)\s*([^]*?)(?=(?:\s+[A-Da-d]\))|$)/g;
    const options = [];
    const letters = [];
    let m;
    while ((m = regex.exec(optRaw)) !== null) {
      letters.push(m[1].toUpperCase());
      options.push(`${m[1].toUpperCase()}) ${m[2].trim()}`);
    }
    const targetLetter = ansPart.replace(/[^A-Da-d]/g, "").slice(0, 1).toUpperCase();
    const correctIdx = letters.indexOf(targetLetter);
    return { question: ex.prompt, options, correctIdx: correctIdx >= 0 ? correctIdx : null };
  }

  // =========================================================
  // BOOTSTRAP & EVENT WIRING
  // =========================================================
  function populateHostLessonDropdown() {
    state.availableLessons = loadLessonsFromStorage();
    if (!hostLessonSelect) return;
    if (!state.availableLessons.length) {
      hostLessonSelect.innerHTML = `<option value="">Open Lessons Library in Admin first</option>`;
      return;
    }
    hostLessonSelect.innerHTML = state.availableLessons.map((l) =>
      `<option value="${escapeHtml(l.id)}">[${escapeHtml(l.level || "B1")}] ${escapeHtml(l.title)}</option>`
    ).join("");
    if (INITIAL_LESSON_ID) {
      hostLessonSelect.value = INITIAL_LESSON_ID;
    }
  }

  async function init() {
    if (inputDisplayName) inputDisplayName.value = state.name;
    if (selectRole) selectRole.value = state.role;
    if (inputRoomCode) inputRoomCode.value = state.roomCode;
    if (grRoomCodeBadge) grRoomCodeBadge.textContent = state.roomCode;
    if (grRoomTitle) grRoomTitle.textContent = state.roomTitle;

    // 1. Bind ALL UI buttons & controls synchronously BEFORE any async work
    bindAllEvents();
    populateHostLessonDropdown();
    initWhiteboardEvents();
    updateDirectRoomLink();
    updatePrejoinMediaUi();
    navigator.mediaDevices?.addEventListener?.("devicechange", populateDevices);

    // 2. Fetch existing room metadata non-blockingly
    fetch(`/api/live-rooms/${encodeURIComponent(state.roomCode)}`)
      .then((resp) => (resp.ok ? resp.json() : null))
      .then((data) => {
        if (data?.room?.title) {
          state.roomTitle = data.room.title;
          if (grRoomTitle) grRoomTitle.textContent = state.roomTitle;
        }
      })
      .catch(() => {});

    // 3. Probe camera & mic (with timeout guard; user can also click Allow Mic & Camera anytime)
    await initLocalMedia("", "", { fromGesture: false });
  }

  function bindAllEvents() {
    inputDisplayName?.addEventListener("input", () => {
      state.name = inputDisplayName.value.trim() || "Participant";
      if (previewAvatarInitials) previewAvatarInitials.textContent = getInitials(state.name);
      updateDirectRoomLink();
    });

    selectRole?.addEventListener("change", () => {
      state.role = selectRole.value === "host" ? "host" : "student";
      updateDirectRoomLink();
    });

    inputRoomCode?.addEventListener("input", () => {
      const clean = inputRoomCode.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 24);
      state.roomCode = clean || "SPLUS-LIVE";
      if (grRoomCodeBadge) grRoomCodeBadge.textContent = state.roomCode;
      updateDirectRoomLink();
    });

    document.getElementById("btnRandomizeRoomCode")?.addEventListener("click", () => {
      const nextCode = generateRandomRoomCode();
      state.roomCode = nextCode;
      if (inputRoomCode) inputRoomCode.value = nextCode;
      if (grRoomCodeBadge) grRoomCodeBadge.textContent = nextCode;
      if (!INITIAL_TITLE || state.roomTitle.startsWith("S+ Live Class")) {
        state.roomTitle = `S+ Live Class · ${nextCode}`;
        if (grRoomTitle) grRoomTitle.textContent = state.roomTitle;
      }
      const infoCode = document.getElementById("infoRoomCode");
      if (infoCode) infoCode.textContent = nextCode;
      updateDirectRoomLink();
      showToast(`Room code changed to ${nextCode}`);
    });

    document.getElementById("btnRetryMedia")?.addEventListener("click", () => {
      initLocalMedia(selectMicDevice?.value || "", selectCamDevice?.value || "", { fromGesture: true });
    });

    selectMicDevice?.addEventListener("change", () => {
      initLocalMedia(selectMicDevice.value, selectCamDevice?.value || "", { fromGesture: true });
    });
    selectCamDevice?.addEventListener("change", () => {
      initLocalMedia(selectMicDevice?.value || "", selectCamDevice.value, { fromGesture: true });
    });

    btnPreAudio?.addEventListener("click", toggleAudio);
    btnPreVideo?.addEventListener("click", toggleVideo);
    document.getElementById("btnCopyPrejoinLink")?.addEventListener("click", copyInviteLink);
    document.getElementById("btnCopyInviteTop")?.addEventListener("click", copyInviteLink);
    document.getElementById("btnInfoCopyUrl")?.addEventListener("click", copyInviteLink);

    document.getElementById("btnJoinRoom")?.addEventListener("click", () => {
      state.name = inputDisplayName?.value.trim() || (state.role === "host" ? "Chihab (Teacher)" : "Student");
      state.role = selectRole?.value === "host" ? "host" : "student";
      state.roomCode = inputRoomCode?.value.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 24) || "SPLUS-LIVE";
      if (grRoomCodeBadge) grRoomCodeBadge.textContent = state.roomCode;
      state.intentionallyLeft = false;
      connectAndJoin();
    });

    document.getElementById("btnExitToPortal")?.addEventListener("click", () => {
      if (IS_EMBED && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "splus:live-classroom-closed", roomCode: state.roomCode }, "*");
      } else {
        window.location.href = state.role === "host" ? "admin.html" : "student.html";
      }
    });

    document.getElementById("btnLeaveWaiting")?.addEventListener("click", () => leaveSessionCleanly(false, "Left waiting room."));
    document.getElementById("btnRejoinRoom")?.addEventListener("click", () => {
      state.intentionallyLeft = false;
      endedRoomView.hidden = true;
      greenRoomView.hidden = false;
    });
    document.getElementById("btnCloseEnded")?.addEventListener("click", () => {
      if (IS_EMBED && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "splus:live-classroom-closed", roomCode: state.roomCode }, "*");
      } else {
        window.location.href = state.role === "host" ? "admin.html" : "student.html";
      }
    });

    // Topbar & Layout controls
    document.getElementById("btnRoomInfo")?.addEventListener("click", () => {
      const pop = document.getElementById("roomInfoPopover");
      if (pop) pop.hidden = !pop.hidden;
    });

    document.querySelectorAll("[data-layout]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.layout = btn.dataset.layout === "speaker" ? "speaker" : "gallery";
        document.querySelectorAll("[data-layout]").forEach((b) => b.classList.toggle("active", b === btn));
        renderVideoGrid();
      });
    });

    // Bottom Dock Controls
    document.getElementById("btnToggleAudio")?.addEventListener("click", toggleAudio);
    document.getElementById("btnToggleVideo")?.addEventListener("click", toggleVideo);
    document.getElementById("btnToggleScreen")?.addEventListener("click", toggleScreenShare);
    btnStopScreenStage?.addEventListener("click", stopScreenShare);
    document.getElementById("btnToggleRecord")?.addEventListener("click", toggleRecording);

    document.getElementById("btnDockParticipants").addEventListener("click", () => {
      if (state.sidebarOpen && state.sideTab === "participants") {
        state.sidebarOpen = false;
        classroomSidePanel.hidden = true;
      } else {
        openSidebarTab("participants");
      }
    });
    document.getElementById("btnDockChat").addEventListener("click", () => {
      if (state.sidebarOpen && state.sideTab === "chat") {
        state.sidebarOpen = false;
        classroomSidePanel.hidden = true;
      } else {
        openSidebarTab("chat");
      }
    });
    document.getElementById("btnDockLesson").addEventListener("click", () => {
      if (state.sidebarOpen && state.sideTab === "teach") {
        state.sidebarOpen = false;
        classroomSidePanel.hidden = true;
      } else {
        openSidebarTab("teach");
      }
    });
    document.getElementById("btnDockSecurity").addEventListener("click", () => {
      if (state.sidebarOpen && state.sideTab === "security") {
        state.sidebarOpen = false;
        classroomSidePanel.hidden = true;
      } else {
        openSidebarTab("security");
      }
    });
    document.getElementById("btnOpenPollSidebar").addEventListener("click", () => {
      floatingPollBanner.hidden = true;
      openSidebarTab("teach");
    });

    document.getElementById("btnCloseSidebar").addEventListener("click", () => {
      state.sidebarOpen = false;
      classroomSidePanel.hidden = true;
    });

    document.querySelectorAll("[data-side-tab]").forEach((tab) => {
      tab.addEventListener("click", () => openSidebarTab(tab.dataset.sideTab));
    });

    // Whiteboard Toggle & Tools
    document.getElementById("btnToggleWhiteboard").addEventListener("click", () => {
      if (state.role !== "host" && state.stageMode !== "whiteboard") {
        showToast("Only the teacher can open the shared whiteboard.");
        return;
      }
      if (state.role === "host") {
        const nextMode = state.stageMode === "whiteboard" ? "video" : "whiteboard";
        state.stageMode = nextMode;
        sendWs({ type: "stage:mode", mode: nextMode });
        updatePresentationStage();
        updateDockButtons();
      }
    });
    btnCloseWhiteboard.addEventListener("click", () => {
      if (state.role === "host") {
        state.stageMode = "video";
        sendWs({ type: "stage:mode", mode: "video" });
        updatePresentationStage();
        updateDockButtons();
      }
    });
    document.querySelectorAll("[data-wb-color]").forEach((dot) => {
      dot.addEventListener("click", () => {
        state.wbColor = dot.dataset.wbColor;
        state.wbTool = "pen";
        document.querySelectorAll("[data-wb-color]").forEach((d) => d.classList.toggle("active", d === dot));
      });
    });
    document.querySelectorAll("[data-wb-tool]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wbTool = btn.dataset.wbTool === "eraser" ? "eraser" : "pen";
        document.querySelectorAll("[data-wb-tool]").forEach((b) => b.classList.toggle("active", b === btn));
      });
    });
    document.getElementById("wbWidthSelect").addEventListener("change", (e) => {
      state.wbWidth = Number(e.target.value) || 4.5;
    });
    document.getElementById("btnWbUndo").addEventListener("click", () => sendWs({ type: "wb:undo" }));
    btnWbClear.addEventListener("click", () => sendWs({ type: "wb:clear" }));

    // Live Lesson Stage & Polls
    document.getElementById("btnProjectSelectedLesson").addEventListener("click", () => {
      const id = hostLessonSelect.value;
      const found = state.availableLessons.find((l) => l.id === id);
      if (found) {
        sendWs({ type: "lesson:share", lesson: found });
      }
    });
    btnCloseLessonStage.addEventListener("click", () => {
      if (state.role === "host") sendWs({ type: "lesson:share", lesson: null });
    });
    document.getElementById("btnSpeakLessonNote").addEventListener("click", () => {
      if (!("speechSynthesis" in window) || !state.sharedLesson) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(`${state.sharedLesson.title}. ${state.sharedLesson.notes || ""}`);
      u.lang = "en-US";
      u.rate = 0.96;
      window.speechSynthesis.speak(u);
    });
    stageLessonExercises.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-launch-ex-poll]");
      if (!btn || state.role !== "host" || !state.sharedLesson) return;
      const ex = state.sharedLesson.exercises?.[Number(btn.dataset.launchExPoll)];
      if (!ex) return;
      const parsed = parseExerciseForPoll(ex);
      if (parsed.options.length >= 2) {
        sendWs({
          type: "poll:create",
          question: parsed.question,
          options: parsed.options,
          correctIdx: parsed.correctIdx
        });
        openSidebarTab("teach");
        showToast("Live poll launched to class!");
      }
    });
    document.getElementById("btnLaunchCustomPoll").addEventListener("click", () => {
      const q = document.getElementById("pollQuestionInput").value.trim();
      const opts = document.getElementById("pollOptionsInput").value.split("|").map((s) => s.trim()).filter(Boolean);
      if (!q || opts.length < 2) {
        showToast("Enter a question and at least 2 options separated by |");
        return;
      }
      sendWs({ type: "poll:create", question: q, options: opts });
      document.getElementById("pollQuestionInput").value = "";
      document.getElementById("pollOptionsInput").value = "";
    });
    pollOptionsDisplay.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vote-idx]");
      if (!btn || !state.activePoll) return;
      sendWs({ type: "poll:vote", pollId: state.activePoll.id, optionIndex: Number(btn.dataset.voteIdx) });
    });
    btnClosePoll.addEventListener("click", () => sendWs({ type: "poll:close" }));

    // Reactions & Hand Raise
    document.getElementById("btnDockReactions").addEventListener("click", () => {
      const pop = document.getElementById("reactionsPopover");
      pop.hidden = !pop.hidden;
    });
    document.querySelectorAll("[data-emoji]").forEach((btn) => {
      btn.addEventListener("click", () => {
        sendWs({ type: "reaction:send", emoji: btn.dataset.emoji });
        document.getElementById("reactionsPopover").hidden = true;
      });
    });
    document.getElementById("btnToggleHand").addEventListener("click", () => {
      state.handRaised = !state.handRaised;
      sendWs({ type: "hand:toggle", handRaised: state.handRaised });
      syncSelfPeerInfo();
      updateDockButtons();
      document.getElementById("reactionsPopover").hidden = true;
    });

    // Chat
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      sendWs({
        type: "chat:send",
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        text,
        targetPeerId: chatTargetSelect.value || null
      });
      chatInput.value = "";
    });

    // Host Participant & Security Controls
    document.getElementById("btnAdmitAll").addEventListener("click", () => sendWs({ type: "host:admit-all" }));
    document.getElementById("btnMuteAll").addEventListener("click", () => sendWs({ type: "host:mute-all" }));

    participantsList.addEventListener("click", (e) => {
      const muteBtn = e.target.closest("[data-mute-peer]");
      if (muteBtn) return sendWs({ type: "host:mute-peer", targetPeerId: muteBtn.dataset.mutePeer });
      const remBtn = e.target.closest("[data-remove-peer]");
      if (remBtn) return sendWs({ type: "host:remove", targetPeerId: remBtn.dataset.removePeer });
    });

    waitingQueueList.addEventListener("click", (e) => {
      const admitBtn = e.target.closest("[data-admit-peer]");
      if (admitBtn) return sendWs({ type: "host:admit", targetPeerId: admitBtn.dataset.admitPeer });
      const denyBtn = e.target.closest("[data-deny-peer]");
      if (denyBtn) return sendWs({ type: "host:deny", targetPeerId: denyBtn.dataset.denyPeer });
    });

    videoGrid.addEventListener("click", (e) => {
      const pinBtn = e.target.closest("[data-pin-peer]");
      if (!pinBtn || state.role !== "host") return;
      const targetId = pinBtn.dataset.pinPeer;
      const nextSpotlight = state.spotlightPeerId === targetId ? null : targetId;
      sendWs({ type: "host:spotlight", targetPeerId: nextSpotlight });
    });

    document.getElementById("chkLockRoom").addEventListener("change", (e) => {
      sendWs({ type: "host:lock", locked: e.target.checked });
    });
    document.getElementById("chkWaitingRoom").addEventListener("change", (e) => {
      sendWs({ type: "host:waiting-room", enabled: e.target.checked });
    });

    // Leave / End
    document.getElementById("btnLeaveOrEnd").addEventListener("click", () => {
      if (state.role === "host") {
        const pop = document.getElementById("hostLeavePopover");
        pop.hidden = !pop.hidden;
      } else {
        leaveSessionCleanly(false);
      }
    });
    document.getElementById("btnEndForAll").addEventListener("click", () => leaveSessionCleanly(true, "You ended the live class for all students."));
    document.getElementById("btnLeaveOnly").addEventListener("click", () => leaveSessionCleanly(false, "You left the live class."));
  }

  init();
})();
