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

export async function getUserFlow(userID: string): Promise<StatusFlow[]> {
  const result = await pool.query<StatusFlow>(
    `SELECT source, target, COUNT(*)::int AS value
     FROM (
       SELECT status AS source,
       LEAD(status) OVER (PARTITION BY app_id ORDER BY changed_at, id) AS target
       FROM status_history
       WHERE user_id = $1
     ) AS transitions
     WHERE target IS NOT NULL
     GROUP BY source, target`,
    [userID],
  );

  return result.rows;
}

export async function getReachedStatusCount(
  userID: string,
  statuses: string[],
): Promise<number> {
  const result = await pool.query<{ count: number }>(
    `SELECT COUNT(DISTINCT app_id)::int AS count
    FROM status_history
    WHERE user_id = $1 AND status = ANY($2)`,
    [userID, statuses],
  );

  return result.rows[0]?.count ?? 0;
}
