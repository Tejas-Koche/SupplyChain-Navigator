import { describe, expect, it } from 'vitest';
import { calcAvailable, calcDOI, calcReorderPoint, forecastMAPE, forecastMAE, forecastRMSE, onTimeDelivery, riskScore } from './calculations';

describe('supply chain calculations', () => {
  const item = { onHand: 500, reserved: 80, safetyStock: 100, dailyDemand: 20 };
  it('calculates available inventory, reorder point, and coverage', () => {
    expect(calcAvailable(item)).toBe(420); expect(calcReorderPoint(item)).toBe(380); expect(calcDOI(item)).toBe(21);
  });
  it('calculates forecast error metrics', () => {
    expect(forecastMAE([100,120],[90,130])).toBe(10); expect(forecastRMSE([100,120],[90,130])).toBe(10); expect(forecastMAPE([100,120],[90,130])).toBeCloseTo(9.166,2);
  });
  it('guards rate and risk formulas', () => { expect(onTimeDelivery(9,10)).toBe(90); expect(riskScore(.8,5)).toBe(4); });
});
