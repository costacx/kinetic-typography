---
name: kinetic-typography
description: >-
  Builds kinetic typography videos and animations in code: words that act what they say, letters that jump, fall,
  stretch, spin in rings and tunnels, get sliced or bend like waves, cut to a beat, with real motion blur, exported as
  MP4 (vertical 9:16 or any size). Use when a video is made of text, for a lyric or quote video, an animated slogan,
  a type-only advert or a word on each beat, or when the user asks for tipografía cinética. Not for subtitles over
  footage, slides, or static lettering.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Kinetic Typography

In kinetic typography **the word is the actor**. It does not decorate the message, it does it. `assets/type.js` has the tools for letters, `assets/stage.js` the clock and the shutter, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **The verb decides the movement.** "Fall" falls. If the word is not a verb, look for its weight, its speed or its temperature.
2. **One idea on the screen at a time.** One word, or three that make a wall.
3. **Everything on the beat.** Write the beats first, and put the words on them.
4. **Enormous.** The main word is at least 80% of the width.
5. **Flat colours and one font.** The change of colour is the change of scene.
6. **Fast, and then still.** A word needs a third of a second without moving to be read.
7. **Contrast:** after noise, silence. After many words, one.

## Steps

1. **Take the sentence of the user** and mark the two or three words that can act. The others only arrive.
2. **Choose the beat:** 0.5 seconds is 120 per minute. Give each strong word two beats or more.
3. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's sentence: it is a CostaCX example, so change the words, the colours and the signature.
4. **Write one function for each scene,** with its own time that starts at 0.
5. **Move letters with `each`** and bend them with `bend`.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/coffee.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **In with `out`, away with `into`:** very fast at first and soft at the end, or the opposite.
- **Letters one after another,** with 0.03 to 0.09 seconds between them.
- **Before the jump, down.** When it lands, flat for a moment.
- **A small hit on each beat:** 3% bigger, and back.
- **The cut is hard.** Colours do not fade: they change.

## Before rendering

- [ ] Each word can be read in the contact sheet, or in the frame after it.
- [ ] Only one thing moves fast at a time.
- [ ] Two scenes in a row do not have the same background.
- [ ] The spelling is right, with its accents.
- [ ] For vertical social video: 40 units free on each side, and nothing important in the bottom fifth.

## Do not

- Write the lyrics of a song, or sentences of somebody, that the user has not given.
- Move every word in a different way. Three movements are a style, ten are a mess.
- Use it for long texts. Twenty words are a lot.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The letters are included, so it works offline. They are those of the western European languages.
