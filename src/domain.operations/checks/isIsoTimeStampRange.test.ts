import { asAsciiDigits } from '@/src/.test/asAsciiDigits';
import { isIsoTimeStampRange } from '@/src/domain.operations/checks/isIsoTimeStampRange';

describe('isIsoTimeStampRange', () => {
  it('should return true for valid range', () => {
    expect(
      isIsoTimeStampRange({
        since: asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        until: asAsciiDigits('２０２４-０１-１５T１６:３０:００Z'),
      }),
    ).toBe(true);
  });

  it('should return true for same since and until', () => {
    expect(
      isIsoTimeStampRange({
        since: asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        until: asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      }),
    ).toBe(true);
  });

  it('should return true for reverse order (until before since)', () => {
    expect(
      isIsoTimeStampRange({
        since: asAsciiDigits('２０２４-０１-１５T１６:３０:００Z'),
        until: asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      }),
    ).toBe(true);
  });

  it('should return false for date stamps (not timestamps)', () => {
    expect(
      isIsoTimeStampRange({
        since: '2024-01-15',
        until: '2024-01-22',
      }),
    ).toBe(false);
  });

  it('should return false for wrong keys (start/end)', () => {
    expect(
      isIsoTimeStampRange({
        start: asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        end: asAsciiDigits('２０２４-０１-１５T１６:３０:００Z'),
      }),
    ).toBe(false);
  });

  it('should return false for wrong keys (from/to)', () => {
    expect(
      isIsoTimeStampRange({
        from: asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        to: asAsciiDigits('２０２４-０１-１５T１６:３０:００Z'),
      }),
    ).toBe(false);
  });

  it('should return false for null', () => {
    expect(isIsoTimeStampRange(null)).toBe(false);
  });

  it('should return false for undefined', () => {
    expect(isIsoTimeStampRange(undefined)).toBe(false);
  });

  it('should return false for string', () => {
    expect(
      isIsoTimeStampRange(asAsciiDigits('２０２４-０１-１５T１４:３０:００Z')),
    ).toBe(false);
  });

  it('should return false for array', () => {
    expect(
      isIsoTimeStampRange([
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        asAsciiDigits('２０２４-０１-１５T１６:３０:００Z'),
      ]),
    ).toBe(false);
  });

  it('should return false for empty object', () => {
    expect(isIsoTimeStampRange({})).toBe(false);
  });

  it('should return false when since is invalid', () => {
    expect(
      isIsoTimeStampRange({
        since: 'invalid',
        until: asAsciiDigits('２０２４-０１-１５T１６:３０:００Z'),
      }),
    ).toBe(false);
  });

  it('should return false when until is invalid', () => {
    expect(
      isIsoTimeStampRange({
        since: asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        until: 'invalid',
      }),
    ).toBe(false);
  });
});
