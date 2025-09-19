import db from "./client.js";
import { insertTrack } from "./queries/tracks.js";
import { insertPlaylist, insertPlaylistTrack } from "./queries/playlists.js";
import { faker } from "@faker-js/faker";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  const tracks = [];
  for (let i = 0; i < 20; i++) {
    const track = await insertTrack({
      name: faker.music.songName(),
      duration_ms: faker.number.int({ min: 60000, max: 300000 }),
    });
    tracks.push(track);
  }

  const playlists = [];
  for (let i = 0; i < 10; i++) {
    const playlist = await insertPlaylist({
      name: faker.word.words(3),
      description: faker.lorem.sentence(),
    });
    playlists.push(playlist);
  }

  const used = new Set();
  let count = 0;
  while (count < 15) {
    const playlist = faker.helpers.arrayElement(playlists);
    const track = faker.helpers.arrayElement(tracks);
    const key = `${playlist.id}-${track.id}`;
    if (used.has(key)) continue;

    await insertPlaylistTrack(playlist.id, track.id);
    used.add(key);
    count++;
  }
}
