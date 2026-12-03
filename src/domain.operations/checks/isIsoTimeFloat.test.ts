import { asAsciiDigits } from '@/src/.test/asAsciiDigits';
import { isIsoTimeFloat } from '@/src/domain.operations/checks/isIsoTimeFloat';

describe('isIsoTimeFloat', () => {
  it('should return true for valid time format', () => {
    expect(isIsoTimeFloat(asAsciiDigits('１４:３０:００'))).toBe(true);
  });

  it('should return true for midnight', () => {
    expect(isIsoTimeFloat(asAsciiDigits('００:００:００'))).toBe(true);
  });

  it('should return true for end of day', () => {
    expect(isIsoTimeFloat(asAsciiDigits('２３:５９:５９'))).toBe(true);
  });

  it('should return false for time without seconds', () => {
    expect(isIsoTimeFloat(asAsciiDigits('１４:３０'))).toBe(false);
  });

  it('should return false for single digit hour', () => {
    expect(isIsoTimeFloat(asAsciiDigits('９:３０:００'))).toBe(false);
  });

  it('should return false for hour 24', () => {
    expect(isIsoTimeFloat(asAsciiDigits('２４:００:００'))).toBe(false);
  });

  it('should return false for minute 60', () => {
    expect(isIsoTimeFloat(asAsciiDigits('１４:６０:００'))).toBe(false);
  });

  it('should return false for second 60', () => {
    expect(isIsoTimeFloat(asAsciiDigits('１４:３０:６０'))).toBe(false);
  });

  it('should return false for full timestamp', () => {
    expect(
      isIsoTimeFloat(asAsciiDigits('２０２４-０１-１５T１４:３０:００Z')),
    ).toBe(false);
  });

  it('should return false for invalid string', () => {
    expect(isIsoTimeFloat('invalid')).toBe(false);
  });

  it('should return false for empty string', () => {
    expect(isIsoTimeFloat('')).toBe(false);
  });
});
