import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { RouteStopService } from './route-stop.service';

@Controller('route-stops')
export class RouteStopController {
  constructor(private service: RouteStopService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get('route/:routeId')
  findByRoute(@Param('routeId') routeId: string) {
    return this.service.findByRoute(+routeId);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
