#!/usr/bin/env python3
"""Turns a recording (frames.json + JPEGs) into a constant-30fps H.264 MP4.
Usage: make-video.py <rec dir> <out.mp4> [width]"""
import json, os, subprocess, sys
rec, out = sys.argv[1:3]
width = sys.argv[3] if len(sys.argv) > 3 else None
d = json.load(open(f'{rec}/frames.json'))
frames, marks = d['frames'], d['marks']
t0, t1 = marks[0]['t'], marks[-1]['t']
frames = [f for f in frames if f['t'] <= t1]
before = [f for f in frames if f['t'] <= t0]
seq = ([max(before, key=lambda f: f['t'])] if before else []) + [f for f in frames if f['t'] > t0]
t0 = min(t0, seq[0]['t']) if not before else t0
lines = []
for a, b in zip(seq, seq[1:] + [{'t': t1}]):
    lines += [f"file '{os.path.abspath(rec)}/{a['file']}'", f"duration {max(b['t'] - max(a['t'], t0), 0.001):.4f}"]
lines.append(f"file '{os.path.abspath(rec)}/{seq[-1]['file']}'")
open(f'{rec}/concat.txt', 'w').write('\n'.join(lines) + '\n')
vf = 'fps=30' + (f',scale={width}:-2:flags=lanczos' if width else '') + ',format=yuv420p'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{rec}/concat.txt',
                '-vf', vf, '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-movflags', '+faststart', out], check=True)
print(out, f'{t1 - t0:.1f}s')
