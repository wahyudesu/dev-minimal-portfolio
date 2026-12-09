# Wahyu Portfolio — vertical page film

A 1080x1920, 30 fps, 12 second fframes video of [wahyuikbal.com](https://wahyuikbal.com):
a centered page column with hatched double hairlines, tilted at -14 degrees, straightening
while the bio, work, open source and contact blocks reveal word by word.

| file | what |
| --- | --- |
| `src/lib.rs` | the whole film: layout, word timelines, page rotation |
| `src/main.rs` | the command line (`fframes::cli`) with the Skia/Vulkan backend |
| `media/` | Inter and Newsreader variable fonts embedded into the binary |
| `out.mp4` | the rendered 12 s film (silent) |

## Review and render

```sh
cargo run --release -- inspect --fail-on warning   # missing fonts, clipped text, invalid SVG
cargo run --release -- strip all -n 12             # contact sheet into strip.png
cargo run --release -- frame 11.9s                 # full-size PNG into frames/
cargo run --release -- preview 8.5s                # real-time window, starting at the quote
cargo run --release -- render -o out.mp4           # final 1080x1920 film
```

## Timing

| time | what happens |
| --- | --- |
| 0.0–1.5 s | hairlines draw down, hatched gutters fade in, logo springs, smiley draws |
| 1.8–3.2 s | headline and bio reveal from blur, 40 ms per word |
| 3.5–7.5 s | Work, Open source and Find me rows reveal |
| 7.5–9.5 s | divider draws left to right, serif quote reveals |
| 10.5–12 s | page upright, everything sharp and still |

The page rotates from -14° to 0° across 0–10.5 s with
`cubic-bezier(0.22, 1, 0.36, 1)` and holds.

## Linux build note

fframes links a prebuilt FFmpeg that needs `libx264` build 163 and the ALSA headers. On a
regular Debian/Ubuntu machine install `nasm yasm ffmpeg libx264-dev libopus-dev libasound2-dev
libclang-dev clang ninja-build`. This machine had no root access, so the binary was linked
against a locally extracted ALSA sysroot and `libx264.so.163`; the runtime library is kept at
`target/release/libx264.so.163` and the fframes dylib has `RUNPATH=$ORIGIN`. A clean rebuild
needs those packages or the same local sysroot.
