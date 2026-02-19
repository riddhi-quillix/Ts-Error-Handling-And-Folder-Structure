import { Response } from "express";

type ResponseData = {
  success: boolean;
  message: string | string[];
  data: any;
}

const giveResponse = (
  res: Response,
  statusCode: number,
  success: boolean,
  message: string | string[],
  data: any = {}
): Response => {
  const response: ResponseData = { success, message, data };
  return res.status(statusCode).json(response);
};

export default giveResponse;
