#!/usr/bin/env python3
# Helio VO -> film/audio.wav, loudnorm -15 LUFS, padded to film length 42.4s.
import subprocess
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','film/vo.wav',
  '-af','loudnorm=I=-15:TP=-1.5:LRA=11,apad=whole_dur=42.4','-t','42.4',
  '-ar','48000','-ac','2','film/audio.wav'], check=True)
print('film/audio.wav ready')
