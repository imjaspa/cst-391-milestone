import * as dotenv from 'dotenv';
import * as express from 'express';
import albumsRouter from './src/albums/albums.routes';
import artistsRouter from './src/artists/artists.routes';
import tracksRouter from './src/tracks/tracks.routes';
import logger from './src/middleware/logger.middleware';
import playlistsRouter from './src/playlists/playlists.routes';
import * as cors from 'cors';
import helmet from 'helmet';


dotenv.config();
const app = express();
const port = parseInt(process.env.PORT || '3000');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
if (process.env.NODE_ENV === 'development') {
  app.use(logger);
  console.log(process.env.GREETING + ' in dev mode');
}
app.use('/', [albumsRouter, artistsRouter, tracksRouter, playlistsRouter]);

const server = app.listen(port, () => { 
  console.log(`Example app listening at http://localhost:${port}`)
});

console.log("Server object:", server.address());