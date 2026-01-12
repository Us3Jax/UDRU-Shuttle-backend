import { JwtService } from '@nestjs/jwt';
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class NotificationGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(private jwtService: JwtService) {}

  handleConnection(client: Socket) {
    try {
      console.log('AUTH =>', client.handshake.auth);

      const token = client.handshake.auth?.token;

      if (!token) {
        console.log('❌ No token provided');
        client.disconnect();
        return;
      }

      const payload = this.jwtService.verify(token);
      const userId = payload.sub;

      client.data.userId = userId;
      client.join(`user_${userId}`);

      console.log(`🟢 User ${userId} connected`);
    } catch (err) {
      console.log('❌ Invalid token', err.message);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`🔴 User disconnected`);
  }

  // ใช้ส่ง notification
  sendNotification(userId: number, payload: any) {
    this.server.to(`user_${userId}`).emit('notification', payload);
    console.log(`📤 Sent notification to user ${userId}`);
  }
}
