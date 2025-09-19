import db from "../client.js";

export async function insertPlaylist({ name, description }) {
  const SQL = `
    INSERT INTO playlists(name, description) VALUES ($1, $2) RETURNING *`;
  const { rows } = await db.query(SQL, [name, description]);
  return rows[0];
}

export async function insertPlaylistTrack(playlistId, trackId) {
  const SQL = `
    INSERT INTO playlists_tracks(playlist_id, track_id) VALUES ($1, $2) RETURNING *`;
  const { rows } = await db.query(SQL, [playlistId, trackId]);
  return rows[0];
}
