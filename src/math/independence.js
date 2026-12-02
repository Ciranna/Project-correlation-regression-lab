/** Exact discrete joint-distribution calculations (population moments). */
export const EXAMPLES = {
  independent: {
    title: 'Independent Bernoulli variables',
    description: 'X and Y are independent fair Bernoulli variables. Every joint outcome has probability 1/4.',
    outcomes: [[0,0,.25],[0,1,.25],[1,0,.25],[1,1,.25]]
  },
  uncorrelated: {
    title: 'Dependent but uncorrelated: Y = X²',
    description: 'X is uniform on {−1, 0, 1} and Y = X². Covariance is zero, but Y is determined by X.',
    outcomes: [[-1,1,1/3],[0,0,1/3],[1,1,1/3]]
  },
  correlated: {
    title: 'Dependent and correlated: Y = X',
    description: 'X is fair Bernoulli and Y = X. The two variables are perfectly correlated and dependent.',
    outcomes: [[0,0,.5],[1,1,.5]]
  }
};

export function analyzeJointDistribution(outcomes, tolerance=1e-10) {
  if (!Array.isArray(outcomes) || !outcomes.length) throw new RangeError('Provide a nonempty joint distribution.');
  if (!(Number.isFinite(tolerance) && tolerance>0)) throw new RangeError('Tolerance must be positive and finite.');
  const joint=new Map();let total=0;
  for(const entry of outcomes){
    if(!Array.isArray(entry)||entry.length!==3)throw new TypeError('Each outcome must be [x, y, probability].');
    const [x,y,p]=entry;
    if(![x,y,p].every(Number.isFinite)||p<0)throw new RangeError('Outcomes and probabilities must be finite; probabilities cannot be negative.');
    total+=p;
    const key=JSON.stringify([x,y]);joint.set(key,(joint.get(key)||0)+p);
  }
  if(Math.abs(total-1)>tolerance)throw new RangeError('Probabilities must sum to 1.');
  const xMarginal=new Map(),yMarginal=new Map();let ex=0,ey=0,exy=0,ex2=0,ey2=0;
  for(const [key,p] of joint){const [x,y]=JSON.parse(key);xMarginal.set(x,(xMarginal.get(x)||0)+p);yMarginal.set(y,(yMarginal.get(y)||0)+p);ex+=x*p;ey+=y*p;exy+=x*y*p;ex2+=x*x*p;ey2+=y*y*p;}
  const covariance=exy-ex*ey,varianceX=Math.max(0,ex2-ex*ex),varianceY=Math.max(0,ey2-ey*ey);
  const correlation=varianceX>tolerance&&varianceY>tolerance?Math.max(-1,Math.min(1,covariance/Math.sqrt(varianceX*varianceY))):null;
  const rows=[...joint].map(([key,p])=>{const [x,y]=JSON.parse(key),product=xMarginal.get(x)*yMarginal.get(y);return {x,y,p,product,difference:p-product};}).sort((a,b)=>a.x-b.x||a.y-b.y);
  // Check all combinations, including absent cells with probability zero.
  const xs=[...xMarginal.keys()].sort((a,b)=>a-b),ys=[...yMarginal.keys()].sort((a,b)=>a-b);
  const cells=xs.flatMap(x=>ys.map(y=>{const p=joint.get(JSON.stringify([x,y]))||0,product=xMarginal.get(x)*yMarginal.get(y);return {x,y,p,product,difference:p-product};}));
  const maxFactorizationError=Math.max(...cells.map(c=>Math.abs(c.difference)));
  return {ex,ey,exy,ex2,ey2,varianceX,varianceY,covariance,correlation,independent:maxFactorizationError<=tolerance,uncorrelated:Math.abs(covariance)<=tolerance,maxFactorizationError,rows,cells,xs,ys,xMarginal,yMarginal};
}
