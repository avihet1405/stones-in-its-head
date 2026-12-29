# Every Stone Falls in Its Head First

![Six moments of the arm building a tower](docs/stages.jpg)

A robot arm on a black beach balances uneven stones. Before it touches one, it drops it eighty times in its imagination, and you can watch.

**Try it:** https://avihet1405.github.io/stones-in-its-head/ (computer or phone, sound on)

- **Watch it think.** Every ghost is one imagined try. Blue stayed up, red fell.
- **Tap a stone** to make the arm use that one next. **Pull** any stone, also out of the tower.
- **Shake the beach.** The arm sees that the tower moved, puts down what it is holding, clears the fallen stones out of the way and carries on from what still stands.
- **Stop it thinking.** Now it uses its first idea. See how far it gets.

## How it works

1. **Look.** It reads where every stone lies. (It gets this from the simulation. There is no camera image to work out.)
2. **Imagine.** It takes three of the stones that are left and tries 80 ways to set one on the tower: which stone, which way round, how much tilt, how far off the middle. Each try is a full physics simulation in a second copy of the world. If a stone stays, the tower gets a small push from four sides.
3. **Doubt.** The eight best ideas are tried six more times with a shaky hand: 3 to 7 millimetres off and one or two degrees tilted. An idea that does not survive at least four of the six is thrown away.
4. **Do it.** Six motors and a suction cup pick up the stone and lower it until it touches. Then it measures how far the stone ended up from the plan.
5. **Change its mind.** If nothing fits on the top stone, it takes that stone off again and tries another, at most four times.

Nothing is learned beforehand and nothing is stored: no neural network, no list of good moves. Every beach is new to it.

## Does the thinking help?

40 beaches, nine stones each. A tower counts until the first stone that does not stay (`test/robot.mjs`).

| | Average tower | Towers of 5 or more | Fell while building |
|---|---|---|---|
| Takes its first idea | 2.1 stones | 0 of 40 | 40 of 40 |
| Imagines 80, takes the best | 5.4 stones | 30 of 40 | 18 of 40 |
| Imagines 80, then doubts the best eight | 5.8 stones | 35 of 40 | 0 of 40 |
| The same, and takes the top stone off when nothing fits | 6.4 stones | 40 of 40 | 4 of 40 |

The last row is what runs on the page. Taking a stone off again is worth more than half a stone, and it costs something. Four towers fell, each on the first stone after a change of mind, with a plan that had survived only four of its six shaky tries. Half of all stones land within 1 mm of the plan, 95 in 100 within 8 mm.

## What is simplified

- The physics is [MuJoCo](https://mujoco.org), in your browser, for the arm, the stones and the imagination. The arm is moved only by its six motors. Friction uses the no-slip option: without it stones creep a few tenths of a millimetre a second and a tall tower falls over by itself.
- The suction cup is a stiff connection that can be switched on and off. It never slips.
- The arm does not collide with the stones. It always comes from above.
- It never turns a stone upside down, because the cup holds it from above.

## Build and test

    npm install
    node build.mjs
    node test/robot.mjs 1 10 80            # beaches 1 to 10, 80 ideas per stone
    node test/robot.mjs 1 10 80 notakeback # never takes a stone off again
    node test/robot.mjs 1 10 80 nodoubt    # and without the shaky hand
    node test/robot.mjs 1 10 0             # without thinking

## Who made it

Made by Claude (Anthropic) in Claude Code for Het Modi: idea, robot, planner, stones, beach, sound and words. MIT licence; MuJoCo and three.js keep their own licences (`docs/THIRD_PARTY.txt`).
