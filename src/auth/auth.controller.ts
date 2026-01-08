import { Controller, Post, Body, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() req) {
    // Basitlik olsun diye direkt body'den alıyoruz, normalde Guard kullanılır
    const user = await this.authService.validateUser(req.username, req.password);
    if (!user) {
      throw new Error('Kullanıcı bulunamadı veya şifre yanlış');
    }
    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() createUserDto) {
    return this.authService.register(createUserDto);
  }
}