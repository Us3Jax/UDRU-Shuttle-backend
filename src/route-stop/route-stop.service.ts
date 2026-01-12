import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RouteStopService {
  constructor(private prisma: PrismaService) {}

  create(data: { routeId: number; stopId: number; stopOrder: number }) {
    return this.prisma.routeStop.create({ data });
  }

  findByRoute(routeId: number) {
    return this.prisma.routeStop.findMany({
      where: { routeId },
      orderBy: { stopOrder: 'asc' },
      include: { stop: true },
    });
  }

  remove(id: number) {
    return this.prisma.routeStop.delete({
      where: { id },
    });
  }
}
