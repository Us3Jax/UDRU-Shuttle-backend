import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ScheduleService {
  constructor(private prisma: PrismaService) {}

  create(data: {
    dayOfWeek: string;
    startTime: string;
    endTime: string;
    routeId: number;
  }) {
    return this.prisma.schedule.create({ data });
  }

  findAll() {
    return this.prisma.schedule.findMany({
      // 👇 เพิ่มบรรทัดนี้: เรียงตามเวลาเริ่ม (น้อยไปมาก)
      orderBy: {
        startTime: 'asc',
      },
      include: {
        route: true, // ✅ อันนี้ถูกต้องแล้ว ห้ามลบ
      },
    });
  }
}
