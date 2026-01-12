import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RouteService {
  constructor(private prisma: PrismaService) {}

  create(data: {
    name: string;
    startPoint: string;
    endPoint: string;
    duration: number;
    busId: number;
  }) {
    return this.prisma.route.create({ data });
  }

  async findAll() {
    return this.prisma.route.findMany({
      // 👇 เพิ่มส่วน include นี้เข้าไปครับ สำคัญมาก!
      include: {
        routeStops: {
          orderBy: {
            stopOrder: 'asc', // เรียงลำดับจุดจอด 1, 2, 3...
          },
          include: {
            stop: true, // สั่งให้ดึงข้อมูลชื่อป้าย (Stop) ออกมาด้วย
          },
        },
      },
    });
  }
}
