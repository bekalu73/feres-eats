import express, { Request, Response } from "express";

const router = express.Router();

router.route("/").get(async (req: Request, res: Response) => {
  res.json({
    status: 200,
    message: `Test Route returns`,
  });
});
export default router;
