import {summarize} from './statistics.js';

/** Fit Y on X and X on Y separately, minimizing errors in the predicted variable. */
export function dualRegression(pairs) {
  const s = summarize(pairs);
  const yOnX = s.sxx > 0 ? {
    b: s.sxy / s.sxx,
    a: s.meanY - (s.sxy / s.sxx) * s.meanX
  } : null;
  const xOnY = s.syy > 0 ? {
    b: s.sxy / s.syy,
    a: s.meanX - (s.sxy / s.syy) * s.meanY
  } : null;
  if (!yOnX || !xOnY) return {
    yOnX, xOnY, r: null, slopeProduct: null, rSquared: null,
    reconstructedR: null, difference: null, verified: false,
    reason: 'Both variables must have positive variance to verify the identity.'
  };
  const slopeProduct = yOnX.b * xOnY.b;
  const rSquared = s.correlation ** 2;
  const reconstructedR = Math.sign(s.correlation) * Math.sqrt(Math.max(0, slopeProduct));
  const difference = Math.abs(slopeProduct - rSquared);
  return {yOnX, xOnY, r: s.correlation, slopeProduct, rSquared,
    reconstructedR, difference, verified: difference <= 1e-10,
    reason: 'The signed square root is needed for negative correlation.'};
}
