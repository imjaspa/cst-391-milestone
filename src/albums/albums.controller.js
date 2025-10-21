"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAlbum = exports.updateAlbum = exports.createAlbum = exports.readAlbumsByDescriptionSearch = exports.readAlbumsByArtistSearch = exports.readAlbumsByArtist = exports.readAlbums = void 0;
const AlbumDao = require("./albums.dao");
const TracksDao = require("../tracks/tracks.dao");
const readAlbums = async (req, res) => {
    try {
        let albums;
        let albumId = parseInt(req.query.albumId);
        console.log('albumId', albumId);
        if (Number.isNaN(albumId)) {
            albums = await AlbumDao.readAlbums();
        }
        else {
            albums = await AlbumDao.readAlbumsByAlbumId(albumId);
        }
        await readTracks(albums, res);
        res.status(200).json(albums);
    }
    catch (error) {
        console.error('[albums.controller][readAlbums][Error] ', error);
        res.status(500).json({
            message: 'There was an error when fetching albums'
        });
    }
};
exports.readAlbums = readAlbums;
const readAlbumsByArtist = async (req, res) => {
    try {
        const artist = req.params.artist;
        if (!artist) {
            res.status(400).json({ message: 'Artist parameter is required' });
            return;
        }
        const albums = await AlbumDao.readAlbumsByArtist(artist);
        await readTracks(albums, res);
        res.status(200).json(albums);
    }
    catch (error) {
        console.error('[albums.controller][readAlbums][Error] ', error);
        res.status(500).json({
            message: 'There was an error when fetching albums'
        });
    }
};
exports.readAlbumsByArtist = readAlbumsByArtist;
const readAlbumsByArtistSearch = async (req, res) => {
    try {
        console.log('search', req.params.search);
        const albums = await AlbumDao.readAlbumsByArtistSearch('%' + req.params.search + '%');
        await readTracks(albums, res);
        res.status(200).json(albums);
    }
    catch (error) {
        console.error('[albums.controller][readAlbums][Error] ', error);
        res.status(500).json({
            message: 'There was an error when fetching albums'
        });
    }
};
exports.readAlbumsByArtistSearch = readAlbumsByArtistSearch;
const readAlbumsByDescriptionSearch = async (req, res) => {
    try {
        console.log('search', req.params.search);
        const albums = await AlbumDao.readAlbumsByDescriptionSearch('%' + req.params.search + '%');
        await readTracks(albums, res);
        res.status(200).json(albums);
    }
    catch (error) {
        console.error('[albums.controller][readAlbums][Error] ', error);
        res.status(500).json({
            message: 'There was an error when fetching albums'
        });
    }
};
exports.readAlbumsByDescriptionSearch = readAlbumsByDescriptionSearch;
const createAlbum = async (req, res) => {
    try {
        const okPacket = await AlbumDao.createAlbum(req.body);
        console.log('req.body', req.body);
        console.log('album', okPacket);
        req.body.tracks.forEach(async (track) => {
            try {
                await TracksDao.createTrack(track, okPacket.insertId);
            }
            catch (error) {
                console.error('[albums.controller][createAlbumTracks][Error] ', error);
                res.status(500).json({
                    message: 'There was an error when writing album tracks'
                });
            }
        });
        res.status(200).json(okPacket);
    }
    catch (error) {
        console.error('[albums.controller][createAlbum][Error] ', error);
        res.status(500).json({
            message: 'There was an error when writing albums'
        });
    }
};
exports.createAlbum = createAlbum;
const updateAlbum = async (req, res) => {
    try {
        const okPacket = await AlbumDao.updateAlbum(req.body);
        console.log('req.body', req.body);
        console.log('album', okPacket);
        req.body.tracks.forEach(async (track, index) => {
            try {
                await TracksDao.updateTrack(track);
            }
            catch (error) {
                console.error('[albums.controller][updateAlbum][Error] ', error);
                res.status(500).json({
                    message: 'There was an error when updating album tracks'
                });
            }
        });
        res.status(200).json(okPacket);
    }
    catch (error) {
        console.error('[albums.controller][updateAlbum][Error] ', error);
        res.status(500).json({
            message: 'There was an error when updating albums'
        });
    }
};
exports.updateAlbum = updateAlbum;
async function readTracks(albums, res) {
    for (const album of albums) {
        try {
            const tracks = await TracksDao.readTracks(album.albumId);
            album.tracks = tracks;
        }
        catch (error) {
            console.error('[albums.controller][readTracks][Error] ', error);
            res.status(500).json({
                message: 'There was an error when fetching album tracks'
            });
        }
    }
}
const deleteAlbum = async (req, res) => {
    try {
        let albumId = parseInt(req.params.albumId);
        console.log('albumId', albumId);
        if (!Number.isNaN(albumId)) {
            const response = await AlbumDao.deleteAlbum(albumId);
            res.status(200).json(response);
        }
        else {
            throw new Error("Integer expected for albumId");
        }
    }
    catch (error) {
        console.error('[albums.controller][deleteAlbum][Error] ', error);
        res.status(500).json({
            message: 'There was an error when deleting albums'
        });
    }
};
exports.deleteAlbum = deleteAlbum;
//# sourceMappingURL=albums.controller.js.map