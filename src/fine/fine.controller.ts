import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  calculate(@Query('days') days?: string, @Query('type') type?: string) {
    const d = Number(days);
    if (days === undefined || days === '' || !Number.isInteger(d) || d < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    if (!type || !this.fineService.isValidType(type)) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }
    return { days: d, type, ...this.fineService.calculate(d, type) };
  }
}