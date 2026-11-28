import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  calculate(@Query('units') units?: string, @Query('type') type?: string) {
    const u = Number(units);
    if (units === undefined || units === '' || !Number.isInteger(u) || u < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    if (!type || !this.electricityService.isValidType(type)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }
    return { units: u, type, ...this.electricityService.calculate(u, type) };
  }
}