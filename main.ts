import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const root = process.cwd();
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
const caps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000 };
function count(dir: string): number { return readdirSync(dir).reduce((n, name) => { const p=join(dir,name); return n+1+(statSync(p).isDirectory()?count(p):0); },0); }
function bytes(dir: string): number { return readdirSync(dir).reduce((n,name)=>{const p=join(dir,name);return n+(statSync(p).isDirectory()?bytes(p):statSync(p).size);},0); }
if (count(join(root,'game')) > caps.game_max_files || bytes(join(root,'game')) > caps.game_max_bytes) throw new Error('game tree exceeds output caps');
mkdirSync(out,{recursive:true});
for(const name of ['game','screenshots','dossier.json']) rmSync(join(out,name),{recursive:true,force:true});
for(const name of ['game','screenshots']) cpSync(join(root,name),join(out,name),{recursive:true});
writeFileSync(join(out,'dossier.json'),buildDossier(out,caps));
console.log(`Wrote ${out}: game ${count(join(out,'game'))} entries, ${bytes(join(out,'game'))} bytes`);
