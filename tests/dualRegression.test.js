import {describe,it,expect} from 'vitest';
import {dualRegression} from '../src/math/dualRegression.js';
const approx=(a,b)=>expect(a).toBeCloseTo(b,10);
describe('both OLS regression lines and signed geometric mean',()=>{
  it('calculates both slopes and intercepts for the initial dataset',()=>{
    const d=dualRegression([[1,2],[2,3],[3,5],[4,4],[5,6],[6,8],[7,7],[8,9]]);
    approx(d.yOnX.b,20/21);approx(d.yOnX.a,17/14);
    approx(d.xOnY.b,20/21);approx(d.xOnY.a,-31/42);
    expect(d.verified).toBe(true);
  });
  it('verifies positive imperfect correlation',()=>{
    const d=dualRegression([[1,1],[2,2],[3,2],[4,5]]);
    approx(d.slopeProduct,d.rSquared);approx(d.reconstructedR,d.r);
  });
  it('reconstructs the negative sign instead of taking an unsigned root',()=>{
    const d=dualRegression([[1,9],[2,7],[3,8],[4,5],[5,4],[6,3],[7,2],[8,1]]);
    expect(d.r).toBeLessThan(0);expect(d.yOnX.b).toBeLessThan(0);expect(d.xOnY.b).toBeLessThan(0);
    approx(d.reconstructedR,d.r);expect(d.verified).toBe(true);
  });
  it('produces identical geometric lines for perfect positive correlation',()=>{
    const d=dualRegression([[1,3],[2,5],[3,7]]);
    approx(d.yOnX.b,2);approx(d.xOnY.b,.5);approx(d.r,1);
  });
  it('handles perfect negative correlation',()=>{
    const d=dualRegression([[1,6],[2,4],[3,2]]);
    approx(d.yOnX.b,-2);approx(d.xOnY.b,-.5);approx(d.reconstructedR,-1);
  });
  it('handles zero correlation without dividing by the slope',()=>{
    const d=dualRegression([[-2,4],[-1,1],[0,0],[1,1],[2,4]]);
    approx(d.yOnX.b,0);approx(d.xOnY.b,0);approx(d.reconstructedR,0);expect(d.verified).toBe(true);
  });
  it('shows that the slopes differ when variances differ',()=>{
    const d=dualRegression([[1,2],[2,3],[3,2],[4,5]]);
    expect(d.yOnX.b).not.toBeCloseTo(d.xOnY.b);approx(d.slopeProduct,d.rSquared);
  });
  it('does not define the identity for constant X',()=>{
    const d=dualRegression([[1,2],[1,3],[1,4]]);
    expect(d.yOnX).toBeNull();expect(d.r).toBeNull();expect(d.verified).toBe(false);
  });
  it('does not define the identity for constant Y',()=>{
    const d=dualRegression([[1,2],[2,2],[3,2]]);
    expect(d.xOnY).toBeNull();expect(d.r).toBeNull();expect(d.verified).toBe(false);
  });
  it('rejects invalid datasets',()=>{
    expect(()=>dualRegression([[1,2]])).toThrow(RangeError);
    expect(()=>dualRegression([[1,2],[3,Infinity]])).toThrow(TypeError);
  });
});
