// src/gps/gps.controller.ts

import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { GpsService } from './gps.service';

@Controller('gps')
export class GpsController {
  constructor(private readonly gpsService: GpsService) {}

  @Post()
  create(@Body() body: any) {
    return this.gpsService.create({
      routeId: Number(body.routeId),
      busId: Number(body.busId || body.vehicleId),
      latitude: Number(body.latitude),
      longitude: Number(body.longitude),
      speed: body.speed ? Number(body.speed) : undefined,
    });
  }

  // ✅ อันนี้คืออันใหม่ที่เราต้องการ
  @Get('active')
  getActiveBuses() {
    return this.gpsService.getActiveBuses();
  }

  @Get('route/:routeId/latest')
  getLatest(@Param('routeId') routeId: string) {
    return this.gpsService.getLatestBusLocation(+routeId);
  }

  @Get('route/:routeId')
  getAllLogs(@Param('routeId') routeId: string) {
    return this.gpsService.getRouteLogs(+routeId);
  }
}
