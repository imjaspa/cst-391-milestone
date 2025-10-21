"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readArtists = void 0;
const ArtistDao = require("./artists.dao");
const readArtists = async (req, res) => {
    try {
        const artists = await ArtistDao.readArtists();
        res.status(200).json(artists);
    }
    catch (error) {
        console.error('[artists.controller][readArtists][Error] ', error);
        res.status(500).json({
            message: 'There was an error when fetching artists'
        });
    }
};
exports.readArtists = readArtists;
//# sourceMappingURL=artists.controller.js.map