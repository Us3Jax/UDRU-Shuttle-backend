import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { RouteStopController } from './route-stop.controller';
import { RouteStopService } from './route-stop.service';

@Module({
  imports: [PrismaModule],
  controllers: [RouteStopController],
  providers: [RouteStopService],
})
export class RouteStopModule {}
