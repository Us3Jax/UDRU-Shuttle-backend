import { Body, Controller, Get, Post } from '@nestjs/common';
import { RouteService } from './route.service';
// import Auth Guard พวกนั้นไม่ต้องใช้ชั่วคราว

@Controller('route')
// @UseGuards(JwtAuthGuard, RolesGuard)  <--- ❌ ใส่ // ข้างหน้า หรือลบบรรทัดนี้ทิ้งไปเลยครับ!!!
export class RouteController {
  constructor(private routeService: RouteService) {}

  @Post()
  // @Roles('ADMIN') <--- ❌ อันนี้ก็ปิดไว้ก่อน
  create(@Body() body: any) {
    return this.routeService.create(body);
  }

  @Get()
  findAll() {
    return this.routeService.findAll(); // ✅ เปิดโล่งให้ใครก็ดึงข้อมูลได้
  }
}
