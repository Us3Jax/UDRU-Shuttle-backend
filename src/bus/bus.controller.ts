import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { BusService } from './bus.service';

@Controller('bus')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class BusController {
  constructor(private busService: BusService) {}

  @Post()
  create(@Body() body: { plateNumber: string; capacity: number }) {
    return this.busService.create(body);
  }

  @Get()
  findAll() {
    return this.busService.findAll();
  }
}
