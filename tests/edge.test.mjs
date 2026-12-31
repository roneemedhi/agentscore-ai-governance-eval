import assert from "node:assert";
import { clampPercent, normalizeWeights, sanitizeResults, sanitizeWeights } from "../src/logic.js";
const criteria = [{id:"a",default:35},{id:"b",default:25},{id:"c",default:20},{id:"d",default:12},{id:"e",default:8}];
assert.equal(clampPercent(-50), 0); assert.equal(clampPercent(2000000), 100);
assert.equal(clampPercent(NaN), 0); assert.equal(clampPercent(Infinity), 0);
assert.deepEqual(sanitizeWeights({a:2000000,b:-5,c:NaN}, criteria), {a:100,b:0,c:0,d:12,e:8});
assert.deepEqual(sanitizeWeights(null, criteria), {a:35,b:25,c:20,d:12,e:8});
const n = normalizeWeights({a:1,b:1,c:1,d:0,e:0}, criteria);
assert.equal(Object.values(n).reduce((x,y)=>x+y,0), 100);
assert.deepEqual(normalizeWeights({a:0,b:0,c:0,d:0,e:0}, criteria), {a:0,b:0,c:0,d:0,e:0});
const defaults = [{key:"groundedness",label:"G",color:"#000",value:84,detail:"x"},
                  {key:"citation",label:"C",color:"#000",value:77,detail:"y"}];
const r = sanitizeResults({metrics:[{value:2000000}],passCount:-3,warnCount:"x",composite:NaN,ranAt:5}, defaults);
assert.equal(r.metrics[0].value, 100); assert.equal(r.metrics[1].value, 77);
assert.equal(r.passCount, 0); assert.equal(r.composite, 0); assert.equal(r.ranAt, null);
assert.equal(sanitizeResults(null, defaults).composite, 84);
console.log("agentscore-ai-governance-eval edge tests passed");
