import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SubscriptionService {
  constructor(private prisma: PrismaService) {}

  subscribe(userId: number, stopId: number) {
    return this.prisma.subscription.create({
      data: {
        userId,
        stopId,
      },
    });
  }

  unsubscribe(id: number) {
    return this.prisma.subscription.update({
      where: { id },
      data: { isActive: false },
    });
  }

  mySubscriptions(userId: number) {
    return this.prisma.subscription.findMany({
      where: {
        userId,
        isActive: true,
      },
      include: {
        stop: true,
      },
    });
  }
}
