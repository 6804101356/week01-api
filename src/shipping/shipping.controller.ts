import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  calculate(@Query('weight') weight?: string, @Query('zone') zone?: string) {
    const w = Number(weight);
    if (weight === undefined || weight === '' || Number.isNaN(w) || w <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }
    if (zone === undefined || !this.shippingService.isValidZone(zone)) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }
    const fee = this.shippingService.calculate(w, zone);
    return { weight: w, zone, ...fee };
  }
}