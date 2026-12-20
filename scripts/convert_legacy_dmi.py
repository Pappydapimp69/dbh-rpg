#!/usr/bin/env python3
"""Convert legacy BYOND binary DMI sheets to PNG + JSON. Requires Pillow.
Format reference: https://www.byond.com/forum/post/189170
The byte after 04 DMI is direction count, not a version.
"""
import argparse
import json
import struct
from pathlib import Path
from PIL import Image

DIRECTIONS = ["south", "north", "east", "west", "southeast", "southwest", "northeast", "northwest"]

def decode(data, compatibility=0):
    pos = 0
    def take(n):
        nonlocal pos
        if pos + n > len(data):
            raise ValueError("truncated DMI")
        out = data[pos:pos+n]
        pos += n
        return out
    def read(fmt):
        return struct.unpack("<"+fmt, take(struct.calcsize("<"+fmt)))
    if take(4) != b"\x04DMI":
        raise ValueError("unsupported binary signature")
    directions, colors = read("BH")
    if directions not in (1,4,8) or not 1 <= colors <= 256:
        raise ValueError("invalid header")
    palette = []
    for i in range(colors):
        r,b,g = take(3)
        palette.append((r,g,b,255 if i else 0))
    bits = max(1,(colors-1).bit_length())
    if compatibility in (52, 64) and colors == 49:
        palette.extend([(255,0,255,255)] * (compatibility-colors))
    palette_limit = len(palette)
    count, = read("H")
    states, images = [], []
    for _ in range(count):
        dirs, frames, delay, flags, length = read("HHHBH")
        if dirs not in (1,4,8) or not frames:
            raise ValueError("invalid state")
        name = take(length) if length else b"\x00"
        if name[-1] != 0:
            raise ValueError("invalid state name")
        state = dict(name=name[:-1].decode("latin1"), dirs=dirs, frames=frames,
                     delay_ticks=delay, rewind=bool(flags&1), movement=bool(flags&2),
                     flags=flags, tiles=[])
        for frame in range(frames):
            for direction in range(dirs):
                icon_id, runs = read("IH")
                lengths = take(runs) if runs else bytes([1])*1024
                if sum(lengths) != 1024:
                    raise ValueError("invalid pixel run lengths")
                packed = take(((len(lengths)+7)//8)*bits)
                value = int.from_bytes(packed,"little")
                total = len(packed)*8
                pixels = []
                for j,n in enumerate(lengths):
                    index = (value >> (j*bits)) & ((1<<bits)-1)
                    if index >= palette_limit:
                        raise ValueError("palette index out of range")
                    pixels.extend([palette[index]]*n)
                image = Image.new("RGBA",(32,32))
                image.putdata(pixels)
                state["tiles"].append(dict(index=len(images), frame=frame, direction=DIRECTIONS[direction], icon_id=icon_id))
                images.append(image)
        states.append(state)
    if take(1) != b"\x02":
        raise ValueError("missing hotspot marker")
    for state in states:
        for tile in state["tiles"]:
            raw = int.from_bytes(take(3),"little")
            tile["hotspot"] = [raw&31,(raw>>5)&63]
    if pos != len(data):
        raise ValueError("unexpected trailing bytes")
    return states, images

def convert(source, destination):
    data = source.read_bytes()
    try:
        states, images = decode(data)
        mode = 'strict'
    except ValueError as exc:
        if str(exc) != 'palette index out of range':
            raise
        try:
            states, images = decode(data, compatibility=52)
            mode = 'compatibility-52'
        except ValueError as fallback_exc:
            if str(fallback_exc) != 'palette index out of range':
                raise
            states, images = decode(data, compatibility=64)
            mode = 'compatibility-64'
        print('WARNING: compatibility palette uses magenta for unknown colors', source)
    columns = min(16,max(1,len(images)))
    sheet = Image.new("RGBA",(columns*32,max(1,(len(images)+columns-1)//columns)*32))
    for i,image in enumerate(images):
        sheet.paste(image,((i%columns)*32,(i//columns)*32))
    for state in states:
        for tile in state["tiles"]:
            i=tile["index"]
            tile.update(x=(i%columns)*32,y=(i//columns)*32)
    destination.parent.mkdir(parents=True,exist_ok=True)
    sheet.save(str(destination)+".png")
    Path(str(destination)+".json").write_text(json.dumps(dict(width=32,height=32,decode_mode=mode,states=states),indent=2),encoding="utf-8")

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source",type=Path)
    parser.add_argument("output",type=Path)
    args=parser.parse_args()
    files=sorted(p for p in args.source.rglob("*") if p.is_file() and p.name.lower().endswith((".dmi",".dmi.bin")))
    failures=[]
    for p in files:
        rel=p.relative_to(args.source)
        name=p.name[:-8] if p.name.lower().endswith(".dmi.bin") else p.name[:-4]
        try:
            convert(p,args.output/rel.parent/name)
            print("OK",rel)
        except Exception as e:
            failures.append((str(rel),str(e)))
            print("FAILED",rel,e)
    print(f"{len(files)-len(failures)}/{len(files)} converted")
    return int(bool(failures) or not files)

if __name__=="__main__":
    raise SystemExit(main())
