import express, { type Request, type Response } from 'express';
import { getEnv } from './utils/getEnv.js';

const app = express();
const { PORT } = getEnv();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello world!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});
