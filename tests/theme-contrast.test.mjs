import assert from "node:assert";
// WCAG AA contrast for the semantic pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [["#6b4a36","#fff4e2"],["#0f766e","#fff4e2"],["#ffffff","#c4272e"],["#3a2318","#ffd93d"],["#fff4e2","#2a1a10"],["#fff4e2","#38251a"],["#5eead4","#2a1a10"],["#b3125f","#fff4e2"]];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("agentscore-ai-governance-eval theme contrast tests passed");
