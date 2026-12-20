import type {Fighter} from "./power.js";
import {dmRound} from "../compat/math.js";
export function revert(a:Fighter,ultimate=false){a.MaxPl=dmRound(a.MaxPl/4);a.Str=dmRound(a.Str/(ultimate?8:4));a.Def=dmRound(a.Def/4);a.KIA=dmRound(a.KIA/4);a.ss=0;if(ultimate)a.uss=0;a.Pl=Math.min(a.Pl,a.MaxPl);}
