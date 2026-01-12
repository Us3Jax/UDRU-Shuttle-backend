import { Controller, Get } from '@nestjs/common';
import { StopService } from './stop.service';

@Controller('stop') // 👈 เช็คคำนี้ว่า 'stop' หรือ 'stops'
// @UseGuards(JwtAuthGuard, RolesGuard) <--- ❌ ปิดไว้เหมือน Route ครับ
export class StopController {
  constructor(private readonly stopService: StopService) {}

  @Get()
  findAll() {
    return this.stopService.findAll();
  }
}
