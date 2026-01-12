import { Module } from '@nestjs/common';
import { NotificationsModule } from '../notifications/notifications.module';
import { PrismaModule } from '../prisma/prisma.module';
import { GpsController } from './gps.controller';
import { GpsService } from './gps.service';

@Module({
  imports: [PrismaModule, NotificationsModule],
  providers: [GpsService],
  controllers: [GpsController],
})
export class GpsModule {}
