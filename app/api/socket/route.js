import { Server } from "socket.io";

let io;

export async function GET(req) {
  if (!io) {
    io = new Server(globalThis.server, {
      path: "/api/socket",
    });

    io.on("connection", (socket) => {
      console.log("User connected");
    });
  }

  return new Response("Socket initialized");
}