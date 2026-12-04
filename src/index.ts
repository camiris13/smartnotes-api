import express from 'express';
import { getEnv } from './utils/getEnv.js';
import router from './router/router.js';

const app = express();
const { PORT } = getEnv();

app.use(express.json());
app.use(router);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}.`);
});
