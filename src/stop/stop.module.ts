import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { StopController } from './stop.controller';
import { StopService } from './stop.service';

@Module({
  imports: [PrismaModule],
  controllers: [StopController],
  providers: [StopService],
})
export class StopModule {}
