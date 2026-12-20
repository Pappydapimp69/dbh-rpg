// DM round(value, 1) rounds down to the integer multiple.
export const dmRound = (value:number, step=1) => Math.floor(value/step)*step;
