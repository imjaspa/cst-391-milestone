"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = require("dotenv");
const express = require("express");
const albums_routes_1 = require("./src/albums/albums.routes");
const artists_routes_1 = require("./src/artists/artists.routes");
const tracks_routes_1 = require("./src/tracks/tracks.routes");
const logger_middleware_1 = require("./src/middleware/logger.middleware");
const playlists_routes_1 = require("./src/playlists/playlists.routes");
const cors = require("cors");
const helmet_1 = require("helmet");
dotenv.config();
const app = express();
const port = parseInt(process.env.PORT || '3000');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use((0, helmet_1.default)());
if (process.env.NODE_ENV === 'development') {
    app.use(logger_middleware_1.default);
    console.log(process.env.GREETING + ' in dev mode');
}
app.use('/', [albums_routes_1.default, artists_routes_1.default, tracks_routes_1.default, playlists_routes_1.default]);
const server = app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});
console.log("Server object:", server.address());
//# sourceMappingURL=app.js.map