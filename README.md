# Kinetic Typography

**A kinetic typography skill for AI agents.** Words that do what they say, on the beat of a drum: they jump, fall off their nails, grow until you go through them, spin in tunnels, get sliced and become waves. Every letter is a list of points, so it can be bent, cut and built with. With the motion blur of a real camera. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="Words that act what they say: WORDS CAN MOVE, JUMP, FALL, GROW, SPIN, SLICE, WAVE. Then letters build the face of a robot"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. "Words can move" builds a wall, "jump" jumps, and "fall" falls letter by letter. "Grow" gets so big that we go through its O and come to a tunnel of rings. In the second row "slice" is cut, "wave" becomes water, and the letters meet to build a robot: two O, a U that smiles, brackets for ears and an i for its antenna. It winks, and the signature arrives.

## Install

```bash
npx skills add costacx/kinetic-typography
```

Or copy `skills/kinetic-typography/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the kinetic-typography skill. Vertical 8-second kinetic typography for a gym: "Stronger than yesterday". "Stronger" lifts itself, "than" is small and waits, and "yesterday" is crushed under it. Black, white and one orange.

> Use the kinetic-typography skill. Kinetic typography for this sentence, one word on each beat at 120 BPM. Choose three words that act what they say, and let the others only arrive.

More prompts, and a step-by-step guide, in the [mini manual](skills/kinetic-typography/MANUAL.md).

## What it does

- **Letters made of points,** so a word can bend, wave, squash and stretch without losing its edge.
- **Rings, tunnels and paths** of words.
- **Blocks:** words that fill a box exactly, as in a poster.
- **Cuts, outlines, thick sides** and pictures inside the letters.
- **A shutter:** real motion blur, or none.
- **Colours that travel** along a word or round a point.
- **194 letters and signs,** with accents and ñ.
- **MP4 export** in any size, with drum, clap, bass and a few notes.

## Frames

| | | |
|---|---|---|
| ![JUMP, with each letter in its own moment of the jump](media/frame-1.jpg) | ![A tunnel of rings that say SPIN](media/frame-2.jpg) | ![The signature, COSTA CX, in colours that travel](media/frame-3.jpg) |

## A second example

![Five frames of a kinetic typography piece for a coffee shop](media/example-2.jpg)

The morning of a coffee shop: "wake" gets up with effort, "up" does not, and two rings of words turn in a cup. The scene is in [`examples/coffee.js`](skills/kinetic-typography/examples/coffee.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/kinetic-typography/scripts/requirements.txt
python3 skills/kinetic-typography/scripts/capture.py skills/kinetic-typography/assets sheet   # contact sheet
python3 skills/kinetic-typography/scripts/capture.py skills/kinetic-typography/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/kinetic-typography/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
