import {summarize} from './statistics.js';

/** Ordinary least squares of Y on X, including an intercept. */
export function linearRegression(pairs) {
  const s = summarize(pairs);
  if (!(s.sxx > 0)) throw new RangeError('Regression Y on X is undefined: X has zero variance.');
  const b = s.sxy / s.sxx;
  const a = s.meanY - b * s.meanX;
  const observations = pairs.map(([x,y],index) => {
    const fitted = a + b*x;
    const residual = y-fitted;
    return {index:index+1,x,y,fitted,residual,residualSquared:residual*residual};
  });
  const sse = observations.reduce((total,row)=>total+row.residualSquared,0);
  // When Y is constant, all fitted values equal Y: SSE=0 but R² is undefined.
  const rSquared = s.syy > 0 ? Math.max(0,Math.min(1,1-sse/s.syy)) : null;
  const rmse = Math.sqrt(sse/s.n);
  return {a,b,sse,rSquared,rmse,observations,meanX:s.meanX,meanY:s.meanY,sxx:s.sxx,syy:s.syy,sxy:s.sxy};
}

/** Sum of squared vertical errors for a proposed intercept and slope. */
export function sumSquaredErrors(pairs,a,b) {
  if (![a,b].every(Number.isFinite)) throw new TypeError('Coefficients must be finite.');
  const s=summarize(pairs);
  return pairs.reduce((sum,[x,y])=>sum+(y-a-b*x)**2,0);
}
