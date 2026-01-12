import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StopService {
  constructor(private prisma: PrismaService) {}

  create(data: { name: string; latitude: number; longitude: number }) {
    return this.prisma.stop.create({ data });
  }

  findAll() {
    return this.prisma.stop.findMany();
  }

  findOne(id: number) {
    return this.prisma.stop.findUnique({
      where: { id },
    });
  }

  update(
    id: number,
    data: { name?: string; latitude?: number; longitude?: number },
  ) {
    return this.prisma.stop.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.stop.delete({
      where: { id },
    });
  }
}
