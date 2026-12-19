import { analyzeFloorplanImage, generateSampleFloorplanPngs } from '../../server/src/services/floorplanAnalyzer.js';
import {createRequire} from 'node:module'; const sharp=createRequire(new URL('../../server/package.json',import.meta.url))('sharp');
import {writeFileSync} from 'node:fs';
const samples=await generateSampleFloorplanPngs();
const l=await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="480" height="330"><rect width="100%" height="100%" fill="white"/><path d="M50 40H400V190H300V290H50Z" stroke="black" stroke-width="7" fill="none"/><text x="130" y="135" font-size="32" fill="black">204</text></svg>')).png().toBuffer();
for(const [i,buf] of [...samples.map(s=>Buffer.from(s.dataUrl.split(',')[1],'base64')),l].entries()){
writeFileSync('tmp/judges/sample'+i+'.png',buf);
const result=await analyzeFloorplanImage(buf,{floor:i+1});
console.log(i,result.analyzerUsed,result.regions.map(r=>[r.name,r.confidence,r.uncertain,r.points.length,r.walls.filter(w=>w.type==='door').length]));
}