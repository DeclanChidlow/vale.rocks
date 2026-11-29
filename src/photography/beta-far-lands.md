---
image: /assets/photography/beta-far-lands.avif
description: Far Lands in Minecraft Beta 1.7.3.
alt_text: Bugged Minecraft terrain which forms a tall, abrupt wall of stone, dirt, and sand. Cave-like holes extending straight into the face of the wall are numerous. The terrain imposes over otherwise typical-looking Beta Minecraft world generation.
pub_time: 2026-11-29
location: Minecraft
game: true
version: Beta 1.7.3
platform: PC
---

Fundamentally, Minecraft is a voxel game -- it is made of cubes. However, at 12,550,824 blocks from world origin, the very maths that makes up the game crumble.

At this point, the collision of blocks does not line up with their visual appearance. By this point player position has lost precision such that granular movement is lost and is only measured in full-block increments.

Minecraft's world generation uses a Perlin noise generator. At high distances from the world's origin, the generator encounters a 32-bit integer overflow which results in terrain generation breaking completely, causing the beloved [Far Lands](<https://minecraft.wiki/w/Far_Lands_(Java_Edition)>) pictured.

To take this picture, I had to disable the mod [Optifine](https://optifine.net), as it seemed to cause precision to break in many situations such that only every second block would render, causing a striped appearance.
