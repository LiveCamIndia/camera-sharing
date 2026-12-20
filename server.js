const express = require("express");
const http = require("http");
const crypto = require("crypto");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static("public"));

const sessions = new Map();

app.get("/api/create", (req, res) => {
  const room = crypto.randomBytes(12).toString("hex");
  const token = crypto.randomBytes(24).toString("hex");
  sessions.set(room, { token, created: Date.now() });
  const origin = `${req.protocol}://${req.get("host")}`;
  res.json({
    cameraUrl: `${origin}/camera.html?room=${room}&token=${token}`,
    viewerUrl: `${origin}/view.html?room=${room}&token=${token}`
  });
});

io.on("connection", socket => {
  socket.on("join", ({ room, token, role }) => {
    const s = sessions.get(room);
    if (!s || s.token !== token || !["camera", "viewer"].includes(role)) {
      socket.emit("error-message", "Link invalid ya expire ho gaya hai.");
      return;
    }
    const roomName = `${room}:${token}`;
    socket.data.roomName = roomName;
    socket.data.role = role;
    socket.join(roomName);
    socket.to(roomName).emit("peer-ready", { role });
    socket.emit("joined", { role });
  });

  for (const event of ["offer", "answer", "ice-candidate", "hangup"]) {
    socket.on(event, data => {
      if (socket.data.roomName) {
        socket.to(socket.data.roomName).emit(event, data);
      }
    });
  }

  socket.on("disconnect", () => {
    if (socket.data.roomName) socket.to(socket.data.roomName).emit("peer-left");
  });
});

// Remove old sessions after 2 hours.
setInterval(() => {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000;
  for (const [room, s] of sessions) if (s.created < cutoff) sessions.delete(room);
}, 10 * 60 * 1000);

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Camera sharing app running on port ${port}`));