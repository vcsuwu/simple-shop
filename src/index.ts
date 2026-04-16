import express from 'express';
import { HomePage } from './components/HomePage.js';

import type { returnComponent } from './types/component.js';

const app = express();
const port = 3030;

function sendComponent(res: any, content: Exclude<returnComponent,Promise<any>>) {
  res.send(content)
}

app.get('/', async (req, res) => {
  sendComponent(res, await HomePage())
});

app.listen(port, () => {
  console.log(`Hello im listening on port: ${port}...`);
});
