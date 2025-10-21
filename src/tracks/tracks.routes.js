"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TracksController = require("./tracks.controller");
const router = (0, express_1.Router)();
router.get('/tracks/:albumId', TracksController.readTracks);
router.post('/tracks', TracksController.createTrack);
router.put('/tracks', TracksController.updateTrack);
exports.default = router;
//# sourceMappingURL=tracks.routes.js.map