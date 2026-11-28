import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.json({ limit: '512kb' }));
app.use((_req, res, next) => {
  res.setHeader('Permissions-Policy', 'camera=*, microphone=*, display-capture=*');
  next();
});

// Prevent serving server/config/backend migration files over HTTP
const BLOCKED_PREFIXES = [
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
  '/supabase',
  '/docs',
  '/AGENTS.md',
  '/LAUNCH-CHECKLIST.md',
];

app.use((req, res, next) => {
  const reqPath = req.path.toLowerCase();
  if (
    BLOCKED_PREFIXES.some(
      (prefix) => reqPath === prefix.toLowerCase() || reqPath.startsWith(`${prefix.toLowerCase()}/`),
    )
  ) {
    return res.status(404).send('Not found');
  }
  next();
});

// ============================================================
// Live Classroom Authoritative State Store (Zoom-Integrated)
// ============================================================
const liveRooms = new Map();

function normalizeRoomCode(raw) {
  return String(raw || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, '')
    .slice(0, 24);
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `SPLUS-${suffix}`;
}

function getOrCreateRoom(rawCode, seed = {}) {
  const code = normalizeRoomCode(rawCode) || generateRoomCode();
  let room = liveRooms.get(code);
  if (!room) {
    room = {
      code,
      title: String(seed.title || `S+ Live Class · ${code}`).slice(0, 120),
      program: String(seed.program || 'Live English Class').slice(0, 80),
      hostName: String(seed.hostName || 'S+ Teacher').slice(0, 60),
      createdAt: Date.now(),
      startedAt: null,
      locked: false,
      waitingRoomEnabled: Boolean(seed.waitingRoomEnabled),
      recording: false,
      stageMode: seed.lesson ? 'lesson' : 'video', // 'video' | 'whiteboard' | 'lesson'
      spotlightPeerId: null,
      sharedLesson: seed.lesson || null,
      activePoll: null,
      chat: [],
      strokes: [],
      peers: new Map(),   // peerId -> { info, ws }
      waiting: new Map(), // peerId -> { info, ws }
    };
    liveRooms.set(code, room);
  } else {
    if (seed.title) room.title = String(seed.title).slice(0, 120);
    if (seed.program) room.program = String(seed.program).slice(0, 80);
    if (seed.hostName) room.hostName = String(seed.hostName).slice(0, 60);
    if (seed.lesson) {
      room.sharedLesson = seed.lesson;
      room.stageMode = 'lesson';
    }
    if (typeof seed.waitingRoomEnabled === 'boolean') {
      room.waitingRoomEnabled = seed.waitingRoomEnabled;
    }
  }
  return room;
}

function serializeRoomSummary(room) {
  return {
    code: room.code,
    title: room.title,
    program: room.program,
    hostName: room.hostName,
    createdAt: room.createdAt,
    startedAt: room.startedAt,
    locked: room.locked,
    waitingRoomEnabled: room.waitingRoomEnabled,
    recording: room.recording,
    stageMode: room.stageMode,
    participantCount: room.peers.size,
    waitingCount: room.waiting.size,
    hasLesson: Boolean(room.sharedLesson),
    lessonTitle: room.sharedLesson?.title || '',
    status: room.peers.size > 0 ? 'live' : 'scheduled',
  };
}

function serializeRoomFull(room) {
  return {
    ...serializeRoomSummary(room),
    spotlightPeerId: room.spotlightPeerId,
    sharedLesson: room.sharedLesson,
    activePoll: room.activePoll,
    chat: room.chat.slice(-100),
    strokes: room.strokes.slice(-1200),
    peers: Array.from(room.peers.values()).map((entry) => entry.info),
    waiting: Array.from(room.waiting.values()).map((entry) => entry.info),
  };
}

function sendJson(ws, payload) {
  if (ws && ws.readyState === 1) {
    ws.send(JSON.stringify(payload));
  }
}

function broadcastRoom(room, payload, excludePeerId = null) {
  const encoded = JSON.stringify(payload);
  for (const [peerId, entry] of room.peers.entries()) {
    if (peerId !== excludePeerId && entry.ws.readyState === 1) {
      entry.ws.send(encoded);
    }
  }
}

function broadcastHosts(room, payload) {
  const encoded = JSON.stringify(payload);
  for (const entry of room.peers.values()) {
    if (entry.info.role === 'host' && entry.ws.readyState === 1) {
      entry.ws.send(encoded);
    }
  }
}

function admitPeerToRoom(room, peerEntry) {
  room.waiting.delete(peerEntry.info.peerId);
  room.peers.set(peerEntry.info.peerId, peerEntry);
  if (!room.startedAt) {
    room.startedAt = Date.now();
  }

  sendJson(peerEntry.ws, {
    type: 'room:init',
    selfPeerId: peerEntry.info.peerId,
    room: serializeRoomFull(room),
  });

  broadcastRoom(
    room,
    {
      type: 'peer:joined',
      peer: peerEntry.info,
    },
    peerEntry.info.peerId,
  );

  broadcastHosts(room, {
    type: 'waiting:update',
    waiting: Array.from(room.waiting.values()).map((w) => w.info),
  });
}

// REST Endpoints for scheduling/listing/closing rooms
app.get('/api/live-rooms', (_req, res) => {
  const rooms = Array.from(liveRooms.values())
    .sort((a, b) => (b.peers.size - a.peers.size) || (b.createdAt - a.createdAt))
    .map(serializeRoomSummary);
  res.json({ rooms });
});

app.get('/api/live-rooms/:code', (req, res) => {
  const code = normalizeRoomCode(req.params.code);
  const room = liveRooms.get(code);
  if (!room) {
    return res.status(404).json({ error: 'Room not found' });
  }
  res.json({ room: serializeRoomSummary(room) });
});

app.post('/api/live-rooms', (req, res) => {
  const body = req.body || {};
  const code = normalizeRoomCode(body.code) || generateRoomCode();
  const room = getOrCreateRoom(code, {
    title: body.title,
    program: body.program,
    hostName: body.hostName,
    lesson: body.lesson || null,
    waitingRoomEnabled: Boolean(body.waitingRoomEnabled),
  });
  res.status(201).json({
    room: serializeRoomSummary(room),
    joinUrl: `/live-classroom.html?room=${encodeURIComponent(room.code)}`,
  });
});

app.delete('/api/live-rooms/:code', (req, res) => {
  const code = normalizeRoomCode(req.params.code);
  const room = liveRooms.get(code);
  if (!room) {
    return res.status(404).json({ error: 'Room not found' });
  }
  broadcastRoom(room, { type: 'room:ended', reason: 'Ended by academy administrator.' });
  for (const w of room.waiting.values()) {
    sendJson(w.ws, { type: 'room:ended', reason: 'Ended by academy administrator.' });
  }
  liveRooms.delete(code);
  res.json({ ok: true });
});

app.use(
  express.static(__dirname, {
    extensions: ['html'],
    dotfiles: 'ignore',
    setHeaders: (res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Permissions-Policy', 'camera=*, microphone=*, display-capture=*');
    },
  }),
);

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws/classroom' });

wss.on('connection', (ws) => {
  let activeRoom = null;
  let activePeerId = null;

  ws.isAlive = true;
  ws.on('pong', () => {
    ws.isAlive = true;
  });

  ws.on('message', (raw) => {
    let msg = null;
    try {
      msg = JSON.parse(String(raw));
    } catch {
      return;
    }
    if (!msg || typeof msg.type !== 'string') return;

    if (msg.type === 'room:join') {
      const code = normalizeRoomCode(msg.roomCode) || 'SPLUS-CLASS';
      const room = getOrCreateRoom(code, {
        title: msg.roomTitle,
        program: msg.program,
        hostName: msg.role === 'host' ? msg.name : undefined,
        lesson: msg.lesson || null,
        waitingRoomEnabled: typeof msg.waitingRoomEnabled === 'boolean' ? msg.waitingRoomEnabled : undefined,
      });

      const role = msg.role === 'host' ? 'host' : 'student';
      const peerId = String(msg.peerId || `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`).slice(0, 64);

      if (room.locked && role !== 'host') {
        sendJson(ws, { type: 'room:rejected', reason: 'This classroom is locked by the teacher.' });
        return;
      }

      activeRoom = room;
      activePeerId = peerId;

      const peerInfo = {
        peerId,
        name: String(msg.name || (role === 'host' ? 'Teacher' : 'Student')).trim().slice(0, 60),
        role,
        audioOn: Boolean(msg.audioOn),
        videoOn: Boolean(msg.videoOn),
        screenSharing: false,
        handRaised: false,
        speaking: false,
        joinedAt: Date.now(),
      };

      const peerEntry = { info: peerInfo, ws };
      const hasHostPresent = Array.from(room.peers.values()).some((p) => p.info.role === 'host');

      if (room.waitingRoomEnabled && role !== 'host' && hasHostPresent) {
        room.waiting.set(peerId, peerEntry);
        sendJson(ws, {
          type: 'room:waiting',
          roomCode: room.code,
          title: room.title,
          peerId,
        });
        broadcastHosts(room, {
          type: 'waiting:update',
          waiting: Array.from(room.waiting.values()).map((w) => w.info),
        });
      } else {
        admitPeerToRoom(room, peerEntry);
      }
      return;
    }

    if (!activeRoom || !activePeerId) return;
    const senderEntry = activeRoom.peers.get(activePeerId);
    if (!senderEntry) return;
    const isHost = senderEntry.info.role === 'host';

    switch (msg.type) {
      case 'webrtc:offer':
      case 'webrtc:answer':
      case 'webrtc:ice': {
        const target = activeRoom.peers.get(msg.toPeerId);
        if (target) {
          sendJson(target.ws, {
            type: msg.type,
            fromPeerId: activePeerId,
            sdp: msg.sdp,
            candidate: msg.candidate,
          });
        }
        break;
      }

      case 'media:state': {
        if (typeof msg.audioOn === 'boolean') senderEntry.info.audioOn = msg.audioOn;
        if (typeof msg.videoOn === 'boolean') senderEntry.info.videoOn = msg.videoOn;
        if (typeof msg.screenSharing === 'boolean') senderEntry.info.screenSharing = msg.screenSharing;
        if (typeof msg.speaking === 'boolean') senderEntry.info.speaking = msg.speaking;
        broadcastRoom(activeRoom, {
          type: 'peer:updated',
          peer: senderEntry.info,
        });
        break;
      }

      case 'hand:toggle': {
        senderEntry.info.handRaised = typeof msg.handRaised === 'boolean'
          ? msg.handRaised
          : !senderEntry.info.handRaised;
        broadcastRoom(activeRoom, {
          type: 'peer:updated',
          peer: senderEntry.info,
        });
        break;
      }

      case 'reaction:send': {
        const emoji = String(msg.emoji || '👍').slice(0, 8);
        broadcastRoom(activeRoom, {
          type: 'reaction:burst',
          peerId: activePeerId,
          name: senderEntry.info.name,
          emoji,
        });
        break;
      }

      case 'chat:send': {
        const text = String(msg.text || '').trim().slice(0, 1000);
        if (!text) break;
        const chatId = String(msg.id || `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
        if (activeRoom.chat.some((c) => c.id === chatId)) break; // idempotent

        const targetPeerId = msg.targetPeerId ? String(msg.targetPeerId) : null;
        const messageObj = {
          id: chatId,
          fromPeerId: activePeerId,
          fromName: senderEntry.info.name,
          fromRole: senderEntry.info.role,
          targetPeerId,
          text,
          ts: Date.now(),
        };

        if (targetPeerId) {
          const target = activeRoom.peers.get(targetPeerId);
          sendJson(senderEntry.ws, { type: 'chat:message', message: messageObj });
          if (target && targetPeerId !== activePeerId) {
            sendJson(target.ws, { type: 'chat:message', message: messageObj });
          }
        } else {
          activeRoom.chat.push(messageObj);
          if (activeRoom.chat.length > 150) {
            activeRoom.chat = activeRoom.chat.slice(-150);
          }
          broadcastRoom(activeRoom, { type: 'chat:message', message: messageObj });
        }
        break;
      }

      case 'wb:stroke': {
        const stroke = msg.stroke;
        if (!stroke || !stroke.id || !Array.isArray(stroke.points)) break;
        if (activeRoom.strokes.some((s) => s.id === stroke.id)) break; // idempotent
        activeRoom.strokes.push(stroke);
        if (activeRoom.strokes.length > 1500) {
          activeRoom.strokes = activeRoom.strokes.slice(-1500);
        }
        broadcastRoom(activeRoom, { type: 'wb:stroke', stroke }, activePeerId);
        break;
      }

      case 'wb:undo': {
        for (let i = activeRoom.strokes.length - 1; i >= 0; i -= 1) {
          if (isHost || activeRoom.strokes[i].authorId === activePeerId) {
            activeRoom.strokes.splice(i, 1);
            break;
          }
        }
        broadcastRoom(activeRoom, { type: 'wb:sync', strokes: activeRoom.strokes });
        break;
      }

      case 'wb:clear': {
        if (!isHost) break;
        activeRoom.strokes = [];
        broadcastRoom(activeRoom, { type: 'wb:sync', strokes: [] });
        break;
      }

      case 'stage:mode': {
        if (!isHost) break;
        const allowed = ['video', 'whiteboard', 'lesson'];
        if (allowed.includes(msg.mode)) {
          activeRoom.stageMode = msg.mode;
          broadcastRoom(activeRoom, { type: 'stage:updated', stageMode: activeRoom.stageMode });
        }
        break;
      }

      case 'lesson:share': {
        if (!isHost) break;
        activeRoom.sharedLesson = msg.lesson || null;
        if (msg.lesson) {
          activeRoom.stageMode = 'lesson';
        } else if (activeRoom.stageMode === 'lesson') {
          activeRoom.stageMode = 'video';
        }
        broadcastRoom(activeRoom, {
          type: 'lesson:updated',
          sharedLesson: activeRoom.sharedLesson,
          stageMode: activeRoom.stageMode,
        });
        break;
      }

      case 'poll:create': {
        if (!isHost) break;
        const question = String(msg.question || '').trim().slice(0, 240);
        const options = Array.isArray(msg.options)
          ? msg.options.map((o) => String(o).trim().slice(0, 140)).filter(Boolean).slice(0, 6)
          : [];
        if (!question || options.length < 2) break;
        activeRoom.activePoll = {
          id: `poll-${Date.now()}`,
          question,
          options: options.map((text, idx) => ({ idx, text })),
          votes: {}, // peerId -> optionIdx
          correctIdx: typeof msg.correctIdx === 'number' ? msg.correctIdx : null,
          closed: false,
        };
        broadcastRoom(activeRoom, { type: 'poll:updated', poll: activeRoom.activePoll });
        break;
      }

      case 'poll:vote': {
        const poll = activeRoom.activePoll;
        if (!poll || poll.closed || poll.id !== msg.pollId) break;
        const idx = Number(msg.optionIndex);
        if (!Number.isInteger(idx) || idx < 0 || idx >= poll.options.length) break;
        poll.votes[activePeerId] = idx;
        broadcastRoom(activeRoom, { type: 'poll:updated', poll });
        break;
      }

      case 'poll:close': {
        if (!isHost || !activeRoom.activePoll) break;
        activeRoom.activePoll.closed = true;
        broadcastRoom(activeRoom, { type: 'poll:updated', poll: activeRoom.activePoll });
        break;
      }

      case 'host:admit': {
        if (!isHost) break;
        const waitingEntry = activeRoom.waiting.get(msg.targetPeerId);
        if (waitingEntry) admitPeerToRoom(activeRoom, waitingEntry);
        break;
      }

      case 'host:admit-all': {
        if (!isHost) break;
        for (const waitingEntry of Array.from(activeRoom.waiting.values())) {
          admitPeerToRoom(activeRoom, waitingEntry);
        }
        break;
      }

      case 'host:deny': {
        if (!isHost) break;
        const waitingEntry = activeRoom.waiting.get(msg.targetPeerId);
        if (waitingEntry) {
          activeRoom.waiting.delete(msg.targetPeerId);
          sendJson(waitingEntry.ws, { type: 'room:rejected', reason: 'Host did not admit you to this room.' });
          broadcastHosts(activeRoom, {
            type: 'waiting:update',
            waiting: Array.from(activeRoom.waiting.values()).map((w) => w.info),
          });
        }
        break;
      }

      case 'host:mute-all': {
        if (!isHost) break;
        for (const [pId, entry] of activeRoom.peers.entries()) {
          if (pId !== activePeerId) {
            entry.info.audioOn = false;
            sendJson(entry.ws, { type: 'host:force-mute' });
            broadcastRoom(activeRoom, { type: 'peer:updated', peer: entry.info });
          }
        }
        break;
      }

      case 'host:mute-peer': {
        if (!isHost) break;
        const target = activeRoom.peers.get(msg.targetPeerId);
        if (target) {
          target.info.audioOn = false;
          sendJson(target.ws, { type: 'host:force-mute' });
          broadcastRoom(activeRoom, { type: 'peer:updated', peer: target.info });
        }
        break;
      }

      case 'host:remove': {
        if (!isHost) break;
        const target = activeRoom.peers.get(msg.targetPeerId);
        if (target && msg.targetPeerId !== activePeerId) {
          activeRoom.peers.delete(msg.targetPeerId);
          sendJson(target.ws, { type: 'room:rejected', reason: 'Removed from session by host.' });
          broadcastRoom(activeRoom, { type: 'peer:left', peerId: msg.targetPeerId });
        }
        break;
      }

      case 'host:spotlight': {
        if (!isHost) break;
        activeRoom.spotlightPeerId = msg.targetPeerId || null;
        broadcastRoom(activeRoom, {
          type: 'room:settings',
          spotlightPeerId: activeRoom.spotlightPeerId,
          locked: activeRoom.locked,
          waitingRoomEnabled: activeRoom.waitingRoomEnabled,
          recording: activeRoom.recording,
        });
        break;
      }

      case 'host:lock': {
        if (!isHost) break;
        activeRoom.locked = Boolean(msg.locked);
        broadcastRoom(activeRoom, {
          type: 'room:settings',
          spotlightPeerId: activeRoom.spotlightPeerId,
          locked: activeRoom.locked,
          waitingRoomEnabled: activeRoom.waitingRoomEnabled,
          recording: activeRoom.recording,
        });
        break;
      }

      case 'host:waiting-room': {
        if (!isHost) break;
        activeRoom.waitingRoomEnabled = Boolean(msg.enabled);
        broadcastRoom(activeRoom, {
          type: 'room:settings',
          spotlightPeerId: activeRoom.spotlightPeerId,
          locked: activeRoom.locked,
          waitingRoomEnabled: activeRoom.waitingRoomEnabled,
          recording: activeRoom.recording,
        });
        break;
      }

      case 'host:recording': {
        if (!isHost) break;
        activeRoom.recording = Boolean(msg.recording);
        broadcastRoom(activeRoom, {
          type: 'room:settings',
          spotlightPeerId: activeRoom.spotlightPeerId,
          locked: activeRoom.locked,
          waitingRoomEnabled: activeRoom.waitingRoomEnabled,
          recording: activeRoom.recording,
        });
        break;
      }

      case 'host:end': {
        if (!isHost) break;
        broadcastRoom(activeRoom, { type: 'room:ended', reason: 'Class ended by the teacher.' });
        for (const w of activeRoom.waiting.values()) {
          sendJson(w.ws, { type: 'room:ended', reason: 'Class ended by the teacher.' });
        }
        liveRooms.delete(activeRoom.code);
        activeRoom = null;
        break;
      }

      default:
        break;
    }
  });

  ws.on('close', () => {
    if (!activeRoom || !activePeerId) return;
    const wasAdmitted = activeRoom.peers.delete(activePeerId);
    const wasWaiting = activeRoom.waiting.delete(activePeerId);

    if (wasAdmitted) {
      if (activeRoom.spotlightPeerId === activePeerId) {
        activeRoom.spotlightPeerId = null;
      }
      broadcastRoom(activeRoom, { type: 'peer:left', peerId: activePeerId });
    }
    if (wasWaiting) {
      broadcastHosts(activeRoom, {
        type: 'waiting:update',
        waiting: Array.from(activeRoom.waiting.values()).map((w) => w.info),
      });
    }
  });
});

// Keep WebSocket connections healthy
const heartbeatInterval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (ws.isAlive === false) {
      ws.terminate();
      return;
    }
    ws.isAlive = false;
    ws.ping();
  });
}, 25000);

wss.on('close', () => clearInterval(heartbeatInterval));

server.listen(PORT, HOST, () => {
  console.log(`S+ English Academy server + live classroom WS running at http://${HOST}:${PORT}`);
});
