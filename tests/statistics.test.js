import {describe,it,expect} from 'vitest';
import {parseDataset,summarize,strength} from '../src/math/statistics.js';
describe('Pearson correlation and sample statistics',()=>{
  it('calculates perfect positive correlation',()=>expect(summarize([[1,2],[2,4],[3,6]]).correlation).toBeCloseTo(1));
  it('calculates perfect negative correlation',()=>expect(summarize([[1,6],[2,4],[3,2]]).correlation).toBeCloseTo(-1));
  it('detects zero correlation for a nonlinear relationship',()=>expect(summarize([[-2,4],[-1,1],[0,0],[1,1],[2,4]]).correlation).toBeCloseTo(0));
  it('returns undefined correlation for constant X',()=>expect(summarize([[2,1],[2,3],[2,5]]).correlation).toBeNull());
  it('returns undefined correlation for constant Y',()=>expect(summarize([[1,2],[3,2],[5,2]]).correlation).toBeNull());
  it('computes sample covariance',()=>expect(summarize([[1,2],[2,4],[3,6]]).sampleCovariance).toBeCloseTo(2));
  it('computes sample variances',()=>{const s=summarize([[1,2],[2,4],[3,6]]);expect(s.sampleVarianceX).toBeCloseTo(1);expect(s.sampleVarianceY).toBeCloseTo(4)});
  it('rejects too few observations',()=>expect(()=>summarize([[1,2]])).toThrow());
  it('rejects non-finite observations',()=>expect(()=>summarize([[1,NaN],[2,3]])).toThrow());
  it('parses comma separated pairs',()=>expect(parseDataset('1,2\n3,4')).toEqual([[1,2],[3,4]]));
  it('parses whitespace separated pairs',()=>expect(parseDataset('1 2\n3 4')).toEqual([[1,2],[3,4]]));
  it('rejects invalid rows',()=>expect(()=>parseDataset('1,2\n3,foo')).toThrow());
  it('labels undefined correlations',()=>expect(strength(null)).toMatch(/Undefined/));
});
