import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { SubscriptionService } from './subscription.service';

@UseGuards(JwtAuthGuard)
@Controller('subscriptions')
export class SubscriptionController {
  constructor(private service: SubscriptionService) {}

  @Post()
  subscribe(@Req() req, @Body() body: any) {
    return this.service.subscribe(req.user.userId, body.stopId);
  }

  @Get('me')
  mySubscriptions(@Req() req) {
    return this.service.mySubscriptions(req.user.userId);
  }

  @Delete(':id')
  unsubscribe(@Param('id') id: string) {
    return this.service.unsubscribe(+id);
  }
}
