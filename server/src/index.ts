import express from 'express';
import { HomePage } from './components/HomePage.js';
import type { returnComponent } from './types/component.js';
import path from 'path'

function sendComponent(res: any, content: Exclude<returnComponent,Promise<any>>) {
  res.send(content)
}

const app = express();
const port = 3030;

app.use((req,res,next) => {
  console.log(req.url)
  next()
})

console.log(path.resolve(import.meta.dirname + "../../.." + "/client/assets"))

app.use("/assets", express.static(path.resolve(import.meta.dirname + "../../.." + "/client/src/css")))
app.use("/scripts", express.static(path.resolve(import.meta.dirname + "../../.." + "/client/dist/")))

app.get('/', async (req, res) => {
  sendComponent(res, await HomePage())
});

app.listen(port, () => {
  console.log(`Hello im listening on port: ${port}...`);
});
