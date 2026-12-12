import {CARDS} from './cards.js';
export function offerCards(rng){return [...CARDS].sort(()=>rng()-.5).slice(0,3)}
