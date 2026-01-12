import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { NotificationsService } from './notifications.service';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationsController {
  constructor(private service: NotificationsService) {}

  @Get('me')
  getMyNotifications(@Req() req: any) {
    const userId = req.user.sub;
    return this.service.getMyNotifications(userId);
  }
}
