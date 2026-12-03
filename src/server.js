import 'dotenv/config';
import http from 'http';
import { router } from './routes/index.js';

const port = process.env.PORT || 3000;

const server = http.createServer(router);

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});