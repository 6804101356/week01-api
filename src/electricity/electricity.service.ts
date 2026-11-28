import { Injectable } from '@nestjs/common';

const SERVICE_CHARGES: Record<string, number> = {
  residential: 40,
  business: 90,
};

@Injectable()
export class ElectricityService {
  isValidType(type: string): boolean {
    return Object.hasOwn(SERVICE_CHARGES, type);
  }

  calculate(units: number, type: string) {
    const energyCharge = Math.min(units, 150) * 3 + Math.max(0, units - 150) * 4;
    const serviceCharge = SERVICE_CHARGES[type];
    return { energyCharge, serviceCharge, total: energyCharge + serviceCharge };
  }
}