# Feature F1.4: Audio Encoding (MP3 48kHz / 192kbps)

Encode waveform output to MP3 48k/192k.

## User Stories
- US1.1 As a user, I receive a high-quality MP3 file suitable for playback in browsers.

## Tasks
- T1.4.1 Add encoder dependency (`ffmpeg` or Python encoder lib) to Dockerfile.
- T1.4.2 Implement waveform → MP3 function; ensure sample rate 48k and bitrate 192k.
- T1.4.3 Validate headers and audio duration; add unit tests with a stub waveform.

## DoD
- Produced bytes are MP3 at required parameters; validated in tests.


