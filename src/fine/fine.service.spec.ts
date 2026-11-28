import { Injectable } from '@nestjs/common';

const RATES: Record<string, number> = {
  general: 5,
  reserve: 20,
  reference: 50,
};

@Injectable()
export class FineService {
  isValidType(type: string): boolean {
    return Object.hasOwn(RATES, type);
  }

  calculate(days: number, type: string) {
    const chargeableDays = Math.max(0, days - 3);
    const rate = RATES[type];
    const total = Math.min(500, chargeableDays * rate);
    return { chargeableDays, rate, total };
  }
}