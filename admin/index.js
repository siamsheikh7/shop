import express from "express";
const app = express();
import 'dotenv/config'
import cors from "cors";
import {fileURLToPath} from "url";
import path from "path";

const port = process.env.PORT || 8000;
app.use(cors())
app.use(express.json())

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is runnig on ${port}`);
});