# NINE LATTICES

*An algorithmic philosophy for gravity, packing, and the animals who understand both.*

---

## The Movement

**Nine Lattices** is a generative aesthetic built on a single observation: a cat is a
volume-solving algorithm wearing fur. It surveys a box, computes a fit, and commits —
and if the box is a half-inch too small, it commits anyway and lets its own topology
absorb the error. This is not cuteness. It is constraint satisfaction performed at
room temperature, and it is the oldest packing heuristic on Earth.

The movement takes the falling-block lattice — the most austere packing problem ever
made playable — and asks what it looks like when the pieces are not abstractions but
*animals*. Not animals drawn on the pieces. Animals **in** the pieces: in the mass, in
the settle, in the way a shape twists mid-fall and arrives correctly oriented without
anything having pushed it. The lattice is the constraint. The cat is the solution. The
art is the interval between them.

## Emergence Through Constraint

Every frame is a negotiation between three forces that were tuned against each other
over countless iterations: **gravity**, which is indifferent; **the well**, which is
unforgiving; and **the hand**, which is late. Beauty in this movement is not composed —
it *accretes*. A board twenty rows deep is a sedimentary record of every decision a
player made under time pressure, and no two are the same. The algorithm must never
draw a picture. It must build the conditions under which a picture becomes inevitable,
then get out of the way.

This demands a **meticulously crafted algorithm** at every layer. The rotation system
must obey the wall-kick tables exactly, because a piece that fails to squeeze into a
gap it should have fit destroys the entire premise. The randomiser must be bag-based
and seeded, because the sequence *is* the composition — the same seed must always
produce the same descent, the same crisis, the same rescue. Determinism is not a
technical nicety here. It is the difference between an artwork and an accident. This
is the product of deep computational expertise, and it must feel like it in the first
ten seconds.

## The Righting Reflex

A falling cat has zero net angular momentum and reorients anyway. It bends at the
waist, counter-rotates its halves, and extracts a net change in orientation from a
closed cycle of deformation — a geometric phase, stolen from nothing. Kane and Scher
formalised it in 1969; every cat has known it since the Miocene.

**Every rotation in this system must be animated as a righting reflex, not a hinge.**
The piece tucks — a brief compression toward its own centre — sweeps through the
angle, and extends into the new orientation. The easing curve is not linear and not a
stock ease-out; it is a tuck-and-release with a slight overshoot at the extension,
calibrated by hand until it reads as *muscle* rather than *tween*. This single curve
is where the movement lives or dies. It should be the product of painstaking
optimisation — the kind of parameter that a master of computational aesthetics returns
to forty times and moves by 0.02 each time.

The same principle governs the landing. A cat does not stop; it *absorbs*. Locked
pieces squash on contact and recover, a decaying elastic response scaled to fall
distance. A hard drop hits harder. The well shivers. Nothing in this system arrives
without cost.

## Arnold's Field

Behind the lattice, the void is not empty — it is **mixing**.

The backdrop is a seeded procedural coat: mackerel striping laid over dilute tortie
patching, generated from layered noise into a square field, in the exact greys, creams,
browns and blacks of five specific animals. That field is then pushed, repeatedly,
through Arnold's cat map — the area-preserving toral automorphism
`(x, y) → (2x + y, x + y) mod N` — which shears the coat into filaments, then shears
the filaments into fog, until the image is statistically indistinguishable from noise.

And then, because the map is a permutation on a finite lattice, it comes back. Poincaré
guarantees it. The coat reassembles from its own destruction, whole, and begins again.
The player will never be told this. Most will never notice. Those who do will
understand that the backdrop is not decoration but a **second algorithm running its own
slow argument about order and dissolution** underneath the fast one in the foreground.
Turbulence controls only how quickly the field is driven toward chaos — never whether
it returns. It always returns.

## The Witness

Beside the well sits the animal itself.

It is built from nothing but ellipsoids, cones and a few stroked lines — roughly fifty
primitives, a four-joint spine, a nine-segment tail solved by forward kinematics, ears
that swivel independently, and eyelids that are real geometry rather than a darkened
texture. It is **the cat of the falling piece**: when the coat coming down the well
changes, the animal beside it changes too, crossfading its coat over a quarter of a
second, because an animal never hard-cuts from one body to another.

It watches. Head yaw follows the piece across the columns, head pitch sweeps a full
thirty-five degrees as the piece descends, and both ride critically-damped springs on a
main sequence — large gaze shifts move fast, small ones are lazy — so the neck reads as
muscle rather than as a servo. This single channel does more to make the thing alive
than every other decision combined, and it is worth more care than any of them.

Underneath, an idle layer runs on periods of 2.9, 3.7, 4.1, 5.1, 5.2, 6.7, 7.1, 8.3 and
19 seconds — deliberately incommensurate, so the slowest pairwise beat is over ten
minutes and the pose never visibly repeats. Over the top, reactions blend additively and
decay to nothing: an ear flick on rotation, a flinch and a fast blink on a hard drop, a
settle onto the alternate haunch each time a piece locks, ears forward on a clear, a
genuine vertical startle on a tetris. A T-spin gets the opposite treatment — the head
tilts slowly, the tail *stops*, and exactly one slow blink lands at the end. Stillness
reads as concentration; the contrast with the tetris pop is the joke. A level-up is a
four-beat stretch that finishes in a yawn.

Every channel is clamped to an anatomical limit as the last step, so no combination of
reactions can break the model. Nothing in the pose touches a random number: it is a pure
function of time and game state, which is the same discipline the seeded descent obeys.

And when the well fills and the game ends, the cat does not die. It folds its legs,
squashes to two-thirds height, spreads, half-closes its eyes, wraps its tail around its
front paws, and breathes slower and deeper. It loafs. **If it fits, it sits.**

## Colour As Coat, Light As Hour

The palette is not chosen. It is **derived**. Seven pieces, five cats, and every hue
traced from an actual animal: the blue-grey and cream of a long-haired dilute, the
warm brown mackerel of a tabby built like a loaf, the near-absolute black of a tuxedo,
the bone-white of a bicolour wearing a black mask, the mauve-grey and peach of a
dilute calico. Muted, real, low-chroma — and therefore dangerous, because seven muted
colours are indistinguishable and a Tetris board must be legible at a glance.

The resolution is the eyes. Every one of these animals has a striking iris — pale
green, amber, gold, sulphur-yellow — and so **the coat becomes the body of the block
and the eye colour becomes its rim**. Body for identity, rim for legibility. The
separation is exact, and it was found the way all such things are found: by building
it the obvious way, watching it fail, and rebuilding it.

Per-block chroma jitter, seeded and permanent, ensures no two placed blocks are
identical — fur, not plastic. Light temperature advances with level: dawn, noon, dusk,
night, cycling, because cats follow the sun across a floor and the room changes around
them while they sleep. And the key light breathes — a low-amplitude periodic
modulation, the envelope of a purr, sub-perceptual until you look for it, at which
point you cannot stop seeing it.

## The Standard

Every parameter in this system must feel *arrived at*, never guessed. Lock delay,
auto-shift timing, burst velocity distribution, the exact opacity of a ghost piece, the
number of frames a cleared row flashes before it collapses — each is a decision that
separates a toy from an instrument. The implementation must read as though it were
refined over months by someone at the absolute top of their field: no jitter in the
input loop, no dropped frames under a full board, no rotation that fails when it
obviously should have succeeded.

Beauty here is not in any single frame. It is in the process — a seeded descent, a
mixing field, a hundred small physical responses to a player who is about to make a
mistake. Run the same seed twice and the same pieces arrive in the same order. What is
built from them will never be the same twice.

**If it fits, it sits.**

---

### Seeded Parametric Surface

| Parameter | Governs |
|---|---|
| `seed` | The entire descent — bag order, coat generation, dust, burst geometry |
| `camTilt` / `camDist` | The observer's relationship to the well |
| `fieldTurbulence` | Rate the coat is driven through the cat map toward dissolution |
| `fieldIntensity` | How much of the second algorithm surfaces |
| `dustDensity` | Motes in the light — the sunbeam a cat is already lying in |
| `burstParticles` | Matter released per cleared cell |
| `purrDepth` | Amplitude of the key-light envelope |
| `furJitter` | Per-block chroma variance — the difference between fur and plastic |
| `catScale` | The witness beside the well; 0 sends it out of the room |
| `catLiveliness` | Amplitude of every idle and reaction channel the cat has |
| `startLevel` | Initial gravity, and therefore the hour of the day |
