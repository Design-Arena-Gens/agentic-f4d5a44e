import type { Request, Response } from 'express';
import axios from 'axios';

const AI_BASE_URL = process.env.AI_BASE_URL ?? 'http://localhost:8000';

export async function forwardPredict(req: Request, res: Response) {
  const response = await axios.post(`${AI_BASE_URL}/predict`, req.body);
  return res.json(response.data);
}

export async function forwardExplain(req: Request, res: Response) {
  const response = await axios.post(`${AI_BASE_URL}/explain`, req.body);
  return res.json(response.data);
}

export async function forwardRetrain(req: Request, res: Response) {
  const response = await axios.post(`${AI_BASE_URL}/retrain`, req.body, {
    headers: { 'Content-Type': 'application/json' }
  });
  return res.json(response.data);
}
