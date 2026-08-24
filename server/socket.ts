import { createServer } from "http";
import { Server } from "socket.io";

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
  },
});

io.on("connection", (socket) => {
  console.log("CONNECTED:", socket.id);

  socket.on("video-play", (position) => {
  console.log("Video play received at:", position);

  socket.broadcast.emit("video-play", position);
});

  socket.on("disconnect", () => {
    console.log("DISCONNECTED:", socket.id);
  });
});

httpServer.listen(3001, "127.0.0.1", () => {
  console.log("Socket.IO server running on http://127.0.0.1:3001");
});