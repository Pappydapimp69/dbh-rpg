import {dmRound} from "../compat/math.js";
import type {Trainee} from "./training.js";
export interface Progressing extends Trainee {char:number;MaxExp:number}
export function levelUp(a:Progressing,unlock:(verb:string)=>void){
 if(a.Exp<a.MaxExp||![1,3,4].includes(a.char))return false;
 const v=a.char===4,g=a.char===1;
 const hp=v?7:5;a.Hp+=hp;a.MaxHp+=hp;a.Str+=g?2:3;a.Def+=v?4:g?2:0;a.KIA+=g?3:1;a.Ap+=v?40:20;
 const l=++a.level;let e=a.MaxExp;
 if(l<=25)e=dmRound(e*(v?1.1:1.05));
 if(l===250)unlock("Super_Saiyan");
 if(l>=26&&l<=50){e=v?dmRound(e*1.7):e*1.5;if(g)e=dmRound(e/2);}
 const mul=(f:number)=>{e=v?dmRound(e*f):e*f;};
 if(l>=51&&l<=1100)mul(v?2:1.8);
 if(l>=101&&l<=150)mul(v?2.2:2);
 if(l>=151&&l<=300)mul(v?1.4:1.2);
 if(l>=301&&l<=500)mul(v?1.7:1.5);else mul(v?1.4:1.2);
 a.MaxExp=e;return true;
}
