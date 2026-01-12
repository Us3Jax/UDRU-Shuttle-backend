import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from '../prisma/prisma.service'; // เช็ค path ให้ถูก
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { jwtConstants } from './constants';
import { JwtStrategy } from './jwt.strategy'; // 👈 อย่าลืม import อันนี้

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: jwtConstants.secret, // 👈 ใช้กุญแจเดียวกัน
      signOptions: { expiresIn: '1d' }, // Token อยู่ได้ 1 วัน
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, PrismaService, JwtStrategy], // 👈 ต้องมี JwtStrategy ตรงนี้!!
  exports: [AuthService],
})
export class AuthModule {}
