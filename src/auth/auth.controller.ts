import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  /* =========================
      PUBLIC ENDPOINTS
     ========================= */

  @Post('register')
  register(@Body() body: any) {
    return this.authService.register(body);
  }

  @Post('login')
  login(@Body() body: any) {
    return this.authService.login(body.email, body.password);
  }

  /* =========================
      USER PROFILE (SELF)
     ========================= */

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    const userId = req.user?.sub || req.user?.userId || req.user?.id;
    if (!userId) {
      throw new UnauthorizedException('ไม่พบ User ID ใน Token');
    }
    return this.authService.getUserProfile(+userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('profile')
  updateProfile(
    @Request() req,
    @Body() body: { firstName: string; lastName: string },
  ) {
    const userId = req.user?.sub || req.user?.userId || req.user?.id;
    if (!userId) {
      throw new UnauthorizedException('ไม่พบ User ID ใน Token');
    }
    return this.authService.updateProfile(+userId, body);
  }

  /* =========================
      ADMIN DASHBOARD STATS
     ========================= */

  @UseGuards(JwtAuthGuard)
  @Get('admin/stats')
  async getAdminStats(@Request() req) {
    const userId = req.user?.sub || req.user?.userId || req.user?.id;
    await this.checkAdminRole(+userId);
    return this.authService.getAdminStats();
  }

  /* =========================
      ADMIN USER MANAGEMENT
     ========================= */

  @UseGuards(JwtAuthGuard)
  @Get('admin/users')
  async getAllUsers(@Request() req) {
    const userId = req.user?.sub || req.user?.userId || req.user?.id;
    await this.checkAdminRole(+userId);
    return this.authService.getAllUsers();
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/users/:id/role')
  async updateUserRole(
    @Request() req,
    @Param('id') id: string,
    @Body() body: { role: string },
  ) {
    const userId = req.user?.sub || req.user?.userId || req.user?.id;
    await this.checkAdminRole(+userId);
    return this.authService.updateUserRole(+id, body.role as any);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/users/:id')
  async adminUpdateUser(
    @Request() req,
    @Param('id') id: string,
    @Body()
    body: {
      firstName?: string;
      lastName?: string;
      studentId?: string;
      email?: string;
      role?: string;
      facultyId?: number;
    },
  ) {
    const adminId = req.user?.sub || req.user?.userId || req.user?.id;
    await this.checkAdminRole(+adminId);

    return this.authService.adminUpdateUser(+id, {
      ...body,
      role: body.role as any,
      facultyId: body.facultyId ? Number(body.facultyId) : undefined,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Delete('admin/users/:id')
  async deleteUser(@Request() req, @Param('id') id: string) {
    const userId = req.user?.sub || req.user?.userId || req.user?.id;
    await this.checkAdminRole(+userId);
    return this.authService.deleteUser(+id);
  }

  /* =========================================
      LOCATION / STOP ENDPOINTS
     ========================================= */

  /* =========================================
      LOCATION / STOP ENDPOINTS
     ========================================= */

  @Get('admin/stops')
  async getAllStops() {
    return this.authService.getAllStops();
  }

  @UseGuards(JwtAuthGuard)
  @Post('admin/stops')
  async createStop(
    @Request() req,
    @Body() body: any, // รับข้อมูลทั้งหมด
  ) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.createStop({
      name: body.name,
      latitude: Number(body.latitude),
      longitude: Number(body.longitude),
      description: body.description,
      imageUrl: body.imageUrl,
      operatingHours: body.operatingHours,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/stops/:id')
  async updateStop(@Request() req, @Param('id') id: string, @Body() body: any) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.updateStop(+id, {
      ...body,
      latitude: body.latitude ? Number(body.latitude) : undefined,
      longitude: body.longitude ? Number(body.longitude) : undefined,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Delete('admin/stops/:id')
  async deleteStop(@Request() req, @Param('id') id: string) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.deleteStop(+id);
  }
  /* =========================================
     SCHEDULE & ROUTE ENDPOINTS
     ========================================= */

  @Get('admin/schedules')
  getAllSchedules() {
    return this.authService.getAllSchedules();
  }

  @UseGuards(JwtAuthGuard)
  @Post('admin/schedules')
  async createSchedule(@Request() req, @Body() body: any) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.createSchedule({
      routeId: Number(body.routeId),
      startTime: body.startTime,
      endTime: body.endTime,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/schedules/:id')
  async updateSchedule(
    @Request() req,
    @Param('id') id: string,
    @Body() body: any,
  ) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.updateSchedule(+id, {
      routeId: body.routeId ? Number(body.routeId) : undefined,
      startTime: body.startTime,
      endTime: body.endTime,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Delete('admin/schedules/:id')
  async deleteSchedule(@Request() req, @Param('id') id: string) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.deleteSchedule(+id);
  }

  @Get('admin/routes')
  getAllRoutes() {
    return this.authService.getAllRoutes();
  }

  @UseGuards(JwtAuthGuard)
  @Post('admin/routes')
  async createRoute(@Request() req, @Body() body: any) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.createRoute({
      name: body.name,
      startPoint: body.startPoint,
      endPoint: body.endPoint,
      duration: Number(body.duration),
    });
  }

  @UseGuards(JwtAuthGuard)
  @Delete('admin/routes/:id')
  async deleteRoute(@Request() req, @Param('id') id: string) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.deleteRoute(+id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/routes/:id/stops')
  async updateRouteStops(
    @Request() req,
    @Param('id') id: string,
    @Body() body: { stopIds: number[] },
  ) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.updateRouteStops(+id, body.stopIds);
  }

  /* =========================================
      DRIVER & BUS ENDPOINTS (REAL)
     ========================================= */

  @Get('admin/drivers')
  getAllDrivers() {
    return this.authService.getAllDrivers();
  }

  // ✅ แก้ไขส่วนนี้เรียบร้อย (ลบ userId ออก ใช้ field ใหม่)
  @UseGuards(JwtAuthGuard)
  @Post('admin/drivers')
  async createDriver(@Request() req, @Body() body: any) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.createDriver({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      password: body.password,
      studentId: body.studentId,
      phone: body.phone,
      licenseNo: body.licenseNo,
      busId: body.busId ? Number(body.busId) : undefined,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Patch('admin/drivers/:id')
  async updateDriver(
    @Request() req,
    @Param('id') id: string,
    @Body() body: any,
  ) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.updateDriver(+id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('admin/drivers/:id')
  async deleteDriver(@Request() req, @Param('id') id: string) {
    await this.checkAdminRole(req.user.userId || req.user.sub);
    return this.authService.deleteDriver(+id);
  }

  // ✅ ตรวจสอบว่ามี Endpoint นี้ (ดึงข้อมูล Bus)
  @Get('admin/buses')
  getAllBuses() {
    return this.authService.getAllBuses();
  }

  /* =========================
      HELPER FUNCTIONS
     ========================= */

  private async checkAdminRole(userId: number) {
    const user = await this.authService.getUserProfile(userId);
    if (user.role !== 'ADMIN') {
      throw new UnauthorizedException('Access Denied: Admin only');
    }
  }

  @Get('faculties')
  getFaculties() {
    return this.authService.getFaculties();
  }

  @UseGuards(JwtAuthGuard)
  @Post('change-password') // ✅ Endpoint ใหม่
  async changePassword(@Request() req, @Body() body: any) {
    const userId = req.user?.sub || req.user?.userId || req.user?.id;
    return this.authService.changePassword(+userId, {
      currentPassword: body.currentPassword,
      newPassword: body.newPassword,
    });
  }
}
