/* Joins two copies of the planner that both changed since they last matched (phone and laptop). */
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),obj=x=>x&&typeof x==='object'&&!Array.isArray(x),byId=a=>Array.isArray(a)&&a.every(x=>obj(x)&&'id' in x);
export const merge=(base,mine,theirs)=>{
if(same(mine,theirs)||same(mine,base))return theirs;if(same(theirs,base))return mine;
if(obj(mine)&&obj(theirs)){const b=obj(base)?base:{},out={};for(const k of new Set([...Object.keys(theirs),...Object.keys(mine)])){const inM=k in mine,inT=k in theirs,inB=k in b;if(inM&&inT)out[k]=merge(b[k],mine[k],theirs[k]);else if(inM){if(!inB||!same(mine[k],b[k]))out[k]=mine[k]}else if(!inB||!same(theirs[k],b[k]))out[k]=theirs[k]}return out}
if(byId(mine)&&byId(theirs)&&(mine.length||theirs.length)){const m=a=>new Map((Array.isArray(a)?a:[]).map(x=>[String(x.id),x])),B=m(base),M=m(mine),T=m(theirs),out=[];for(const i of new Set([...T.keys(),...M.keys()])){const x=M.get(i),y=T.get(i),z=B.get(i);if(x&&y)out.push(merge(z,x,y));else if(x){if(!z||!same(x,z))out.push(x)}else if(!z||!same(y,z))out.push(y)}return out}
return mine};
