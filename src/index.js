import express from 'express';
import { addUser } from './models/users.js';

const app = express();
const port = 3030;

app.get('/', async (req, res) => {
  res.send("ok")
});

app.listen(port, () => {
  console.log(`Hello im listening on port: ${port}...`);
});
