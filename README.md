# Nine Lattices

**Cat-themed 3D Tetris.** Seven tetrominoes, five real cats, one seeded descent — and an
animal sitting beside the well who watches the piece come down.

▶ **[Play it](https://timothywong731.github.io/tetris/)**

![Nine Lattices](screenshot.png)

---

## The cats

The palette is not chosen, it is *derived*. Every coat and eye colour is traced from a
photograph of an actual cat.

| Piece | Cat | Coat | Eyes |
|:--|:--|:--|:--|
| **I** | Kelly | long-haired blue-grey dilute | pale green |
| **J** | Kelly | the same animal, night pose | pale green |
| **L** | Mitchell | warm ginger tabby, sun pose | amber |
| **O** | Mitchell | brown tabby — the loaf, the box | amber |
| **S** | Sophie | near-black tuxedo, white locket | sulphur yellow |
| **T** | Tilly | dilute calico, mauve and peach | green |
| **Z** | Cameron | bone white under a black mask | gold-green |

Seven muted real coats are indistinguishable on a Tetris board, so **the coat is the body
of the block and the eye colour is its rim**. Body for identity, rim for legibility. Rim
brightness scales inversely with coat luminance — the tapetum lucidum — which is both true
of cats and the only reason Sophie stays visible against a dark well.

## Controls

| Key | Action |
|:--|:--|
| <kbd>←</kbd> <kbd>→</kbd> | move |
| <kbd>↓</kbd> | soft drop |
| <kbd>↑</kbd> / <kbd>X</kbd> | rotate clockwise |
| <kbd>Z</kbd> | rotate counter-clockwise |
| <kbd>Space</kbd> | hard drop |
| <kbd>C</kbd> / <kbd>Shift</kbd> | hold |
| <kbd>P</kbd> | pause |
| <kbd>R</kbd> | new descent |
| drag | orbit the camera |

Guideline rules throughout: 7-bag randomiser, full SRS rotation with wall kicks, lock delay
with move resets, ghost piece, hold, and T-spin detection — which the game calls a
**SQUEEZE**, because that is what a cat does with a gap.

## What makes it more than a reskin

**The seed fixes the whole descent.** The piece sequence comes from a dedicated seeded
PRNG, kept on its own stream so particles and fur variation can never perturb it. The same
seed always replays the same game — the same crisis, the same rescue. Use ← Prev / Next →
to walk the seed space; what you build from a given sequence is never the same twice.

**Arnold's cat map runs behind the well.** The backdrop is a seeded procedural coat —
mackerel striping over dilute tortie patching — pushed repeatedly through the
area-preserving toral automorphism `(x, y) → (2x + y, x + y) mod N`. It shears the coat
into filaments and then into fog. Because the map is a permutation on a finite lattice, it
eventually reassembles. Poincaré guarantees it. *Field Turbulence* controls only how fast
it dissolves, never whether it returns.

**Rotation is a righting reflex, not a hinge.** A falling cat reorients with zero net
angular momentum by deforming through a closed cycle. Every piece rotation animates as a
tuck, a sweep, and an extension.

**The cat beside the well is the cat of the falling piece.** When the coat coming down
changes, the animal changes too, crossfading its coat over 260 ms. It is built from about
fifty primitives — a four-joint spine, a nine-segment tail solved by forward kinematics,
independently swivelling ears, real eyelid geometry — and it *watches*: head yaw follows
the piece across the columns, pitch sweeps 35° as it falls, both on critically-damped
springs. Idle motion runs on nine incommensurate periods so the pose never visibly
repeats. It flinches at a hard drop, startles at a tetris, tilts its head and stops its
tail at a SQUEEZE, yawns on a level-up, and loafs when you lose.

Nothing in the cat's pose touches a random number. It is a pure function of time and game
state, the same discipline the seeded descent obeys.

## Parameters

The sidebar is a live instrument panel, not a settings screen.

| Parameter | Governs |
|:--|:--|
| `seed` | The entire descent — bag order, coat generation, dust, burst geometry |
| `camTilt` / `camDist` | The observer's relationship to the well |
| `fieldTurbulence` | Rate the coat is driven through the cat map toward dissolution |
| `fieldIntensity` | How much of that second algorithm surfaces |
| `dustDensity` | Motes in the light — the sunbeam a cat is already lying in |
| `burstParticles` | Matter released per cleared cell |
| `purrDepth` | Amplitude of the key-light envelope |
| `furJitter` | Per-block chroma variance — the difference between fur and plastic |
| `catScale` | The witness beside the well; 0 sends it out of the room |
| `catLiveliness` | Amplitude of every idle and reaction channel the cat has |
| `startLevel` | Initial gravity, and therefore the hour of the day |

Changing a parameter never restarts the game. Changing the seed always does.

## Running it

It is one self-contained HTML file. **Open `index.html` in a browser** — no build, no
server, no install. The only external reference is p5.js from a CDN.

## Tests

The game ships with its own runnable check. Open:

```
index.html#selfcheck
```

and read the console. 20 assertions covering the things you cannot see by looking: the
seed→descent contract, the 7-bag distribution, SRS wall kicks using a genuine non-zero kick
offset, T-spin detection in a real T-slot, line clears and row collapse, hold lockout, and
the cat's purity, non-repetition, gaze tracking and anatomical clamps under every reaction
firing at once.

To run it headlessly, as CI does:

```bash
npm install
npm test
```

## Design notes

[`NINE-LATTICES.md`](NINE-LATTICES.md) is the algorithmic philosophy the implementation
expresses — the movement, the constraints, and why each decision is what it is.

## Credits

Built with [p5.js](https://p5js.org/). The cats are Kelly, Mitchell, Sophie, Tilly and
Cameron, who did not consent to being tetrominoes. Their photographs are not included in
this repository; only the colours taken from them.
