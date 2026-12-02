import { describe, expect, it } from "vitest";
import { calculateBalance, calculateSavingsPercentage } from "../utils/finance";

describe('Finance Utilities', () => {

    it('calculates remaining balance correctly', () => {
        expect(calculateBalance(5000, 2000)).toBe(3000);
    });

    it('returns zero when income equals expenses', () => {
        expect(calculateBalance(2000, 2000)).toBe(0);
    });

    it('calculates savings percentage correctly', () => {
        expect(calculateSavingsPercentage(5000, 1000)).toBe(20);
    });

    it('return zero for non-positive income', () => {
        expect(calculateSavingsPercentage(0, 1000)).toBe(0);
    });
})