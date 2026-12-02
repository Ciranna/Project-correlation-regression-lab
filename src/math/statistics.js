export function validatePairs(pairs) {
  if (!Array.isArray(pairs) || pairs.length < 2) throw new RangeError('Provide at least two (x, y) observations.');
  return pairs.map((p, i) => {
    if (!Array.isArray(p) || p.length !== 2 || !p.every(v => typeof v === 'number' && Number.isFinite(v))) {
      throw new TypeError(`Observation ${i + 1} must contain two finite numbers.`);
    }
    return p;
  });
}
export function summarize(pairs) {
  const data = validatePairs(pairs);
  const n = data.length;
  const meanX = data.reduce((s,p)=>s+p[0],0)/n;
  const meanY = data.reduce((s,p)=>s+p[1],0)/n;
  let sxx=0,syy=0,sxy=0;
  for(const [x,y] of data){const dx=x-meanX,dy=y-meanY;sxx+=dx*dx;syy+=dy*dy;sxy+=dx*dy;}
  const correlation = sxx>0 && syy>0 ? sxy/Math.sqrt(sxx*syy) : null;
  return {n,meanX,meanY,sxx,syy,sxy,sampleVarianceX:sxx/(n-1),sampleVarianceY:syy/(n-1),sampleCovariance:sxy/(n-1),correlation};
}
export function parseDataset(text){
  const lines=text.trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(lines.length<2)throw new RangeError('Enter at least two data rows.');
  const pairs=lines.map((line,i)=>{
    const cells=line.split(/[;,\t ]+/).filter(Boolean);
    if(cells.length!==2 || cells.some(v=>v.trim()==='' || !Number.isFinite(Number(v))))throw new TypeError(`Invalid row ${i+1}: use x,y.`);
    return cells.map(Number);
  });
  return validatePairs(pairs);
}
export function strength(r){if(r===null)return 'Undefined (a variable is constant)';const a=Math.abs(r);return a<.2?'Very weak':a<.4?'Weak':a<.6?'Moderate':a<.8?'Strong':'Very strong';}
