import { asAsciiDigits } from '@/src/.test/asAsciiDigits';
import {
  asIsoTimeStamp,
  isIsoTimeStamp,
} from '@/src/domain.operations/checks/isIsoTimeStamp';

describe('isIsoTimeStamp', () => {
  describe('asIsoTimeStamp', () => {
    it('should cast Date to IsoTimeStamp format', () => {
      const date = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
      const result = asIsoTimeStamp(date);
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
    });

    it('should cast string to IsoTimeStamp format', () => {
      const result = asIsoTimeStamp(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
    });

    it('should cast { mse } to IsoTimeStamp format', () => {
      const mse = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      ).getTime();
      const result = asIsoTimeStamp({ mse });
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
    });

    it('should cast { date } to IsoTimeStamp format', () => {
      const date = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
      const result = asIsoTimeStamp({ date });
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
    });

    it('should output correct UTC regardless of input timezone representation', () => {
      // all of these represent the same instant in time
      const inputs = [
        new Date(asAsciiDigits('２０２４-０１-１５T１４:３０:００Z')),
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        asAsciiDigits('２０２４-０１-１５T０９:３０:００-０５:００'), // same instant in EST
        {
          mse: new Date(
            asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
          ).getTime(),
        },
      ];
      for (const input of inputs) {
        expect(asIsoTimeStamp(input)).toEqual(
          asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
        );
      }
    });

    it('should include milliseconds when precision is milli.x10^-3', () => {
      const date = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.１２３Z'),
      );
      const result = asIsoTimeStamp(date, { precision: 'milli.x10^-3' });
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.１２３Z'),
      );
    });

    it('should include milliseconds when precision is milli.x10^-3 even if zero', () => {
      const date = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.０００Z'),
      );
      const result = asIsoTimeStamp(date, { precision: 'milli.x10^-3' });
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.０００Z'),
      );
    });

    it('should strip milliseconds when precision is whole.x10^0', () => {
      const date = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.９９９Z'),
      );
      const result = asIsoTimeStamp(date, { precision: 'whole.x10^0' });
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
    });

    it('should auto-include non-zero milliseconds by default', () => {
      const date = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.１２３Z'),
      );
      const result = asIsoTimeStamp(date);
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.１２３Z'),
      );
    });

    it('should auto-strip zero milliseconds by default', () => {
      const date = new Date(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００.０００Z'),
      );
      const result = asIsoTimeStamp(date);
      expect(result).toEqual(
        asAsciiDigits('２０２４-０１-１５T１４:３０:００Z'),
      );
    });
  });

  describe('isIsoTimeStamp', () => {
    it('should return true for valid IsoTimeStamp format', () => {
      expect(
        isIsoTimeStamp(asAsciiDigits('２０２４-０１-１５T１４:３０:００Z')),
      ).toBe(true);
    });

    it('should return true for midnight timestamp', () => {
      expect(
        isIsoTimeStamp(asAsciiDigits('２０２４-０１-１５T００:００:００Z')),
      ).toBe(true);
    });

    it('should return true for end of day timestamp', () => {
      expect(
        isIsoTimeStamp(asAsciiDigits('２０２４-０１-１５T２３:５９:５９Z')),
      ).toBe(true);
    });

    it('should return false for timestamp without Z suffix', () => {
      expect(
        isIsoTimeStamp(asAsciiDigits('２０２４-０１-１５T１４:３０:００')),
      ).toBe(false);
    });

    it('should return false for timestamp without seconds', () => {
      expect(
        isIsoTimeStamp(asAsciiDigits('２０２４-０１-１５T１４:３０Z')),
      ).toBe(false);
    });

    it('should return false for timestamp with space instead of T', () => {
      expect(
        isIsoTimeStamp(asAsciiDigits('２０２４-０１-１５ １４:３０:００Z')),
      ).toBe(false);
    });

    it('should return false for date only (no time)', () => {
      expect(isIsoTimeStamp('2024-01-15')).toBe(false);
    });

    it('should return true for timestamp with milliseconds', () => {
      expect(
        isIsoTimeStamp(
          asAsciiDigits('２０２４-０１-１５T１４:３０:００.０００Z'),
        ),
      ).toBe(true);
      expect(
        isIsoTimeStamp(
          asAsciiDigits('２０２４-０１-１５T１４:３０:００.１２３Z'),
        ),
      ).toBe(true);
    });

    it('should return false for invalid string', () => {
      expect(isIsoTimeStamp('invalid')).toBe(false);
    });

    it('should return false for empty string', () => {
      expect(isIsoTimeStamp('')).toBe(false);
    });
  });
});
