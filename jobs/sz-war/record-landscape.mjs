// Segment Zero war-full render on Actions: 4 chunks in parallel, concat, interpolate 12->24fps.
// Interface matches kitabedah workflow: node record-landscape.mjs --project . --page film.html --out video-silent.mp4
import { spawn, execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const t0 = Date.now();
const log = m => console.log(`[${((Date.now()-t0)/1000).toFixed(0)}s] ${m}`);
execSync('npm install --ignore-scripts --no-audit --no-fund', { cwd: 'sz', stdio: 'inherit' });
log('deps installed');
const chunks = [[0,10.3],[10.3,20.6],[20.6,30.9],[30.9,41.2]];
const run = (i,[a,b]) => new Promise((res,rej)=>{
  const p = spawn('node', ['tools/render.mjs','episodes/war-full/index.html','--q','s=0.5&sm=512&pcss=0&aoStr=0&dofMax=0&bloom=0','--out',`chunk-${i}.mp4`,'--t0',String(a),'--t1',String(b),'--fps','12','--crf','18'],
    { cwd:'sz', env:{...process.env, CHROME_PATH: process.env.CHROME_PATH || '/usr/bin/google-chrome'} });
  p.stdout.on('data',d=>process.stdout.write(`c${i}: ${d}`));
  p.stderr.on('data',d=>process.stderr.write(`c${i}: ${d}`));
  p.on('close',c=>{ log(`chunk ${i} done code=${c}`); c===0?res():rej(new Error('chunk '+i+' code '+c)); });
});
await Promise.all(chunks.map((c,i)=>run(i,c)));
log('all chunks rendered');
writeFileSync('sz/list.txt', chunks.map((_,i)=>`file 'chunk-${i}.mp4'`).join('\n')+'\n');
execSync('ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c copy raw12.mp4', { cwd:'sz', stdio:'inherit' });
execSync('ffmpeg -y -loglevel error -i sz/raw12.mp4 -vf "minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1" -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p video-silent.mp4', { stdio:'inherit' });
log('video-silent.mp4 ready');
execSync('ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate -of default=noprint_wrappers=1 video-silent.mp4', { stdio:'inherit' });
