import { Module } from '@nestjs/common';
import { NotificationGateway } from './notification.gateway';

@Module({
  imports: [
    // ❌ ลบ ConfigModule + JwtModule ออกทั้งหมด
  ],
  providers: [NotificationGateway],
  exports: [NotificationGateway],
})
export class NotificationsModule {}
