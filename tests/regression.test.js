import {describe,it,expect} from 'vitest';
import {linearRegression,sumSquaredErrors} from '../src/math/regression.js';

describe('Least-squares regression Y on X',()=>{
  const data=[[1,2],[2,3],[3,5],[4,4],[5,6],[6,8],[7,7],[8,9]];
  it('finds exact coefficients for a perfect line',()=>{const r=linearRegression([[1,3],[2,5],[3,7]]);expect(r.a).toBeCloseTo(1);expect(r.b).toBeCloseTo(2);expect(r.sse).toBeCloseTo(0);expect(r.rSquared).toBeCloseTo(1);});
  it('finds a negative slope',()=>{const r=linearRegression([[1,9],[2,7],[3,5],[4,3]]);expect(r.b).toBeCloseTo(-2);expect(r.a).toBeCloseTo(11);});
  it('computes coefficients for the default dataset',()=>{const r=linearRegression(data);expect(r.b).toBeCloseTo(40/42);expect(r.a).toBeCloseTo(5.5-(40/42)*4.5);});
  it('regression line passes through the means',()=>{const r=linearRegression(data);expect(r.a+r.b*r.meanX).toBeCloseTo(r.meanY);});
  it('residuals sum to zero',()=>{const r=linearRegression(data);expect(r.observations.reduce((s,p)=>s+p.residual,0)).toBeCloseTo(0);});
  it('residuals are orthogonal to X',()=>{const r=linearRegression(data);expect(r.observations.reduce((s,p)=>s+p.x*p.residual,0)).toBeCloseTo(0);});
  it('OLS minimizes SSE against nearby coefficients',()=>{const r=linearRegression(data);expect(sumSquaredErrors(data,r.a+.2,r.b+.1)).toBeGreaterThan(r.sse);});
  it('SSE matches sum of squared residuals',()=>{const r=linearRegression(data);expect(r.sse).toBeCloseTo(r.observations.reduce((s,p)=>s+p.residualSquared,0));});
  it('R squared equals Pearson r squared when both variances positive',()=>{const r=linearRegression(data);expect(r.rSquared).toBeCloseTo((40/Math.sqrt(42*42))**2);});
  it('constant X is not identifiable',()=>expect(()=>linearRegression([[2,1],[2,3]])).toThrow(RangeError));
  it('constant Y yields horizontal line and undefined R squared',()=>{const r=linearRegression([[1,4],[2,4],[3,4]]);expect(r.b).toBe(0);expect(r.a).toBe(4);expect(r.rSquared).toBeNull();});
  it('rejects invalid datasets',()=>expect(()=>linearRegression([[1,2]])).toThrow());
  it('rejects invalid proposed coefficients',()=>expect(()=>sumSquaredErrors(data,NaN,1)).toThrow(TypeError));
  it('handles two observations',()=>{const r=linearRegression([[0,1],[2,5]]);expect(r.b).toBeCloseTo(2);expect(r.a).toBeCloseTo(1);});
});
