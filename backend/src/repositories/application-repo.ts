import { pool } from "../db";
import type { Queryable } from "../types/db";
import type { Application, DashboardStats } from "../types/application";
import { StatusCount } from "../types/analytic-response";

export async function getUserApplicationsPage(
  userid: string,
  limit: number,
  offset: number,
  search?: string,
): Promise<{ items: Application[]; total: number }> {
  const pattern = search ? `%${search.replace(/[\\%_]/g, "\\$&")}%` : null;
  const values = [userid, pattern];

  const result = await pool.query<Application>(
    `SELECT id AS "appID", company_name AS "companyName", job_title AS role, status, job_url AS "url"
    FROM applications
    WHERE user_id = $1
      AND ($2::text IS NULL OR company_name ILIKE $2 OR job_title ILIKE $2)
    ORDER BY applied_at DESC, id DESC
    LIMIT $3 OFFSET $4`,
    [...values, limit, offset],
  );

  const count = await pool.query<{ total: number }>(
    `SELECT COUNT(*)::int AS total
    FROM applications
    WHERE user_id = $1
      AND ($2::text IS NULL OR company_name ILIKE $2 OR job_title ILIKE $2)`,
    values,
  );

  return { items: result.rows, total: count.rows[0]?.total ?? 0 };
}

export async function addUserApplicationToDB(
  companyName: string,
  jobTitle: string,
  status: string,
  jobURL: string | undefined,
  userid: string,
  db: Queryable = pool,
): Promise<Application> {
  const result = await db.query<Application>(
    `INSERT INTO applications (user_id, company_name, job_title, status, job_url)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id AS "appID", company_name AS "companyName", job_title AS role, status, job_url AS url`,
    [userid, companyName, jobTitle, status, jobURL],
  );

  const application = result.rows[0];

  if (!application) {
    throw new Error("Failed to create application");
  }
  return application;
}

export async function deleteApplicationFromDB(
  applicationId: string,
  userid: string,
): Promise<number> {
  const result = await pool.query(
    `DELETE FROM applications WHERE id = $1 AND user_id = $2`,
    [applicationId, userid],
  );

  return result.rowCount ?? 0;
}

export async function editApplicationInDB(
  applicationId: string,
  userid: string,
  status: string | undefined,
  jobURL: string | undefined,
  db: Queryable = pool,
): Promise<number> {
  let result;

  if (status !== undefined && jobURL !== undefined) {
    result = await db.query(
      `UPDATE applications
        SET status = $1, job_url = $2, updated_at = now()
        WHERE id = $3 AND user_id = $4`,
      [status, jobURL, applicationId, userid],
    );
  } else if (status !== undefined && jobURL === undefined) {
    result = await db.query(
      `UPDATE applications
    SET status = $1, updated_at = now()
    WHERE id = $2 AND user_id = $3`,
      [status, applicationId, userid],
    );
  } else {
    result = await db.query(
      `UPDATE applications
        SET job_url = $1, updated_at = now()
        WHERE id = $2 AND user_id = $3`,
      [jobURL, applicationId, userid],
    );
  }

  return result.rowCount ?? 0;
}

export async function getApplicationStatus(
  appID: string,
  userID: string,
  db: Queryable = pool,
): Promise<string | null> {
  const result = await db.query<{ status: string }>(
    `SELECT status
    FROM applications
    WHERE id = $1 AND user_id = $2`,
    [appID, userID],
  );

  return result.rows[0]?.status ?? null;
}

export async function getTotalApplications(userID: string): Promise<number> {
  const result = await pool.query<{ count: number }>(
    `SELECT COUNT(*)::int AS count
    FROM applications
    WHERE user_id = $1`,
    [userID],
  );

  return result.rows[0]?.count ?? 0;
}

export async function getActiveStatusCount(
  userID: string,
): Promise<StatusCount[]> {
  const result = await pool.query<StatusCount>(
    `SELECT status, COUNT(*)::int AS count
    FROM applications
    WHERE user_id = $1 AND status IN ('applied', 'interview', 'offer')
    GROUP BY status`,
    [userID],
  );

  return result.rows;
}

export async function getStatusCount(
  userID: string,
): Promise<DashboardStats[]> {
  console.log("type:", typeof userID);
  const result = await pool.query<DashboardStats>(
    `SELECT status, COUNT(*)::int AS count
      FROM applications
      WHERE user_id = $1
      GROUP BY status;`,
    [userID],
  );

  return result.rows;
}
