// created analyticsResponse type and anlytics service
import { Request, Response } from "express";
import * as analyticsService from "../services/analytics-service";

export async function getAnalytics(req: Request, res: Response) {
  const userid = req.userid!;
  const analytics = await analyticsService.getAnalytics(userid);

  return res.status(200).json(analytics);
}
