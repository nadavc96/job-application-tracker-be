import { pool } from "../db";
import type { Queryable } from "../types/db";
import type { StatusFlow } from "../types/status-flow";

export async function insertStatusHistory(
  appID: string,
  userID: string,
  status: string,
  db: Queryable = pool,
): Promise<void> {
  await db.query(
    `INSERT INTO status_history (app_id, user_id, status)
    VALUES ($1, $2, $3)`,
    [appID, userID, status],
  );
}

export async function getUserFlow(userID: string) {
  const result = await pool.query<{
    source: string;
    target: string;
    value: string;
  }>(
    `SELECT source, target, COUNT(*) AS value
     FROM (
       SELECT status AS source,
              LEAD(status) OVER (PARTITION BY app_id ORDER BY changed_at, id) AS target
       FROM status_history
       WHERE user_id = $1
     ) t
     WHERE target IS NOT NULL
     GROUP BY source, target`,
    [userID],
  );

  return (await result).rows.map((r) => ({ ...r, value: Number(r.value) }));
}
