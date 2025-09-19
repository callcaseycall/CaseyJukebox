import db from "../client.js";

export async function insertTrack({ name, duration_ms }) {
  const SQL = `
    INSERT INTO tracks(name, duration_ms) VALUES ($1, $2) RETURNING *`;
  const { rows } = await db.query(SQL, [name, duration_ms]);
  return rows[0];
}
