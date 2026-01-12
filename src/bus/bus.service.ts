import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BusService {
  constructor(private prisma: PrismaService) {}

  create(data: { plateNumber: string; capacity: number }) {
    return this.prisma.bus.create({ data });
  }

  findAll() {
    return this.prisma.bus.findMany();
  }
}
