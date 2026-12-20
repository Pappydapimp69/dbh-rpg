export const characterSlots=4;
export const classes={
 Gohan:{char:1,Str:12,Def:12,KIA:13,Hp:120,MaxHp:120,Ap:20,icon:"gohan.dmi"},
 Piccolo:{icon:"dust.dmi"},
 Trunks:{char:3,Str:13,Def:13,KIA:10,Hp:120,MaxHp:120,Ap:20,icon:"trunks.dmi"},
 Vegeta:{char:4,Str:13,Def:13,KIA:14,Hp:150,MaxHp:150,Ap:40,tfm:10,icon:"vegeta.dmi"}
} as const;
export const normalSpawn=[23,16,1] as const;
export function validName(name:string){return /[a-z0-9]/i.test(name);}
