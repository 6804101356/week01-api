import { Injectable } from '@nestjs/common';

const ZONE_FEE: Record<string, number> = {
  bangkok: 0,
  north: 10,
  south: 25,
};

@Injectable()
export class ShippingService {
  isValidZone(zone: string): boolean {
    return Object.hasOwn(ZONE_FEE, zone);
  }

  calculate(weight: number, zone: string) {
    // 1 กก.แรก 50 บาท ส่วนที่เกินคิด กก.ละ 18 บาท ปัดเศษขึ้นเป็นกก.
    const extraKg = Math.max(0, Math.ceil(weight - 1));
    const baseFee = 50 + extraKg * 18;
    const zoneFee = ZONE_FEE[zone];
    return { baseFee, zoneFee, total: baseFee + zoneFee };
  }
}