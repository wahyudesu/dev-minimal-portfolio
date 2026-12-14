# Wahyu Portfolio — vertical page film

A 1080x1920, 30 fps, 16 second fframes video of [wahyuikbal.com](https://wahyuikbal.com).
The page sits on an isometric three-quarter plane while the bio, work, open source and contact
blocks reveal word by word; then the whole page rotates forward and to the right, settling flat
for the final hold.

| file | what |
| --- | --- |
| `src/lib.rs` | the whole film: layout, word timelines, 3D page projection |
| `src/main.rs` | the command line (`fframes::cli`) with the Skia/Vulkan backend |
| `media/` | Inter and Newsreader variable fonts embedded into the binary |
| `out.mp4` | the rendered 16 s film (silent) |

## Review and render

```sh
cargo run --release -- inspect --fail-on warning   # missing fonts, clipped text, invalid SVG
cargo run --release -- strip all -n 12             # contact sheet into strip.png
cargo run --release -- frame 14s                   # full-size PNG into frames/
cargo run --release -- preview 9.5s                # real-time window, starting at the camera move
cargo run --release -- render -o out.mp4           # final 1080x1920 film
```

## The camera

The page is a flat plane posed in 3D: yaw 32°, pitch 21°, roll -7°. The projection is
orthographic (isometric), which stays affine, so it can be written as one SVG `matrix()` and
applied to the whole page. It holds that pose while every block appears, then eases to flat over
five seconds (`EaseInOut`), so the content swings right and forward into the final composition.

| time | what happens |
| --- | --- |
| 0.0–1.5 s | hairlines draw down, hatched gutters fade in, logo springs, smiley draws |
| 1.8–3.2 s | headline and bio reveal from blur, 40 ms per word |
| 3.5–9.6 s | Work, Open source, Find me and the quote reveal |
| 9.5–14.8 s | the camera rotates the page forward and to the right |
| 14.8–16 s | page flat, everything sharp and still |

## Linux build note

fframes links a prebuilt FFmpeg that needs `libx264` build 163 and the ALSA headers. On a
regular Debian/Ubuntu machine install `nasm yasm ffmpeg libx264-dev libopus-dev libasound2-dev
libclang-dev clang ninja-build`. This machine had no root access, so `.build-env/` holds a
locally extracted ALSA sysroot, the matching `libx264.so.163`, and `patchelf`. Build with:

```sh
BE="$PWD/.build-env"
PKG_CONFIG_PATH="$BE/alsa/usr/lib/x86_64-linux-gnu/pkgconfig" \
PKG_CONFIG_SYSROOT_DIR="$BE/alsa" \
LIBRARY_PATH="$BE/libs" \
RUSTFLAGS="-L native=$BE/libs" \
cargo build --release

# keep the matching x264 next to the fframes dylib for preview/render
cp "$BE/x264/usr/lib/x86_64-linux-gnu/libx264.so.163" target/release/
"$BE/patchelf/usr/bin/patchelf" --set-rpath '$ORIGIN' target/release/libfframes_dylib.so
```

`.build-env/` is gitignored; a clean checkout on a normal machine does not need it.
