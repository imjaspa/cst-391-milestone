"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ArtistsController = require("./artists.controller");
const artistsRouter = (0, express_1.Router)();
artistsRouter
    .route('/artists')
    .get(ArtistsController.readArtists);
exports.default = artistsRouter;
//# sourceMappingURL=artists.routes.js.map