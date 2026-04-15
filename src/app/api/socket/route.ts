import { Server as NetServer } from "http";
import { NextResponse } from "next/server";
import { Server as ServerIO } from "socket.io";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const httpServer = new NetServer();
  const io = new ServerIO(httpServer, {
    path: "/api/socket",
    addTrailingSlash: false,
  });

  io.on("connection", (socket) => {
    const { sessionId, role } = socket.handshake.query;

    console.log(`User connected: ${sessionId} (${role})`);

    if (role === "admin") {
      socket.join("admin");
    } else {
      socket.join(sessionId as string);
      io.to("admin").emit("new_session", {
        sessionId,
        customerName: `Customer ${(sessionId as string).slice(-4)}`,
        unread: 0,
      });
    }

    socket.on("message", (data) => {
      if (data.isAdmin) {
        socket.to(data.sessionId).emit("message", {
          _id: Date.now().toString(),
          senderId: "admin",
          message: data.message,
          createdAt: new Date().toISOString(),
        });
      } else {
        io.to("admin").emit("message", {
          _id: Date.now().toString(),
          senderId: data.sessionId,
          message: data.message,
          createdAt: new Date().toISOString(),
        });
      }
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${sessionId}`);
    });
  });

  return new NextResponse("Socket.io server running", {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
    },
  });
}

// For Next.js 15, we need to set up a route handler for Socket.io
// In production, use a custom server instead