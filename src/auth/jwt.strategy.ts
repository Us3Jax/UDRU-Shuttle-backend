import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { jwtConstants } from './constants';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // รับ Token จาก Header Bearer
      ignoreExpiration: false, // ถ้า Token หมดอายุ ให้ Error เลย
      secretOrKey: jwtConstants.secret, // ต้องตรงกับ constants.ts
    });
  }

  async validate(payload: any) {
    // 👇 ตรงนี้สำคัญ! มันจะแปลง payload ใน Token ให้กลายเป็น req.user
    // payload.sub คือ ID ที่เราใส่ไปตอน Login
    return { userId: payload.sub, role: payload.role };
  }
}
