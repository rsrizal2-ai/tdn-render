#!/usr/bin/env python3
# Helio VO (from FB #125 kit, -15.2 LUFS) -> film/audio.wav for the kitabedah mux step.
import subprocess, sys
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','film/vo.m4a','-ar','48000','-ac','2','film/audio.wav'], check=True)
print('film/audio.wav ready')
