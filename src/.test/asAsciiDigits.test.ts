import { asAsciiDigits } from './asAsciiDigits';

// note: tsc's `**/*.ts` include skips dot dirs, so this file is never type-checked; it asserts runtime only
describe('asAsciiDigits', () => {
  it('swaps every fullwidth digit for its ascii twin', () => {
    expect(asAsciiDigits('０１２３４５６７８９')).toEqual('0123456789');
  });

  it('leaves ascii digits and other characters as is', () => {
    expect(asAsciiDigits('v2-P１D-x')).toEqual('v2-P1D-x');
  });

  it('returns the input unchanged when it has no fullwidth digit', () => {
    expect(asAsciiDigits('PT30M')).toEqual('PT30M');
  });
});
