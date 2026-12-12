export const W=1280,H=800, C={ink:'#14100e',panel:'#211a16',line:'#554338',paper:'#eadbb8',muted:'#b9a88b',ember:'#f18a36',teal:'#91d9c8',red:'#d65b52',shadow:'#100d11'};
export const CARD_TYPES=['ATTACK','SKILL','POWER'];
export const seeded=(n)=>{let x=n>>>0;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296}};
