"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAlbum = exports.updateAlbum = exports.createAlbum = exports.readAlbumsByAlbumId = exports.readAlbumsByDescriptionSearch = exports.readAlbumsByArtistSearch = exports.readAlbumsByArtist = exports.readAlbums = void 0;
const mysql_connector_1 = require("../services/mysql.connector");
const albums_queries_1 = require("./albums.queries");
const readAlbums = async () => {
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.readAlbums, []);
};
exports.readAlbums = readAlbums;
const readAlbumsByArtist = async (artistName) => {
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.readAlbumsByArtist, [artistName]);
};
exports.readAlbumsByArtist = readAlbumsByArtist;
const readAlbumsByArtistSearch = async (search) => {
    console.log('search param', search);
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.readAlbumsByArtistSearch, [search]);
};
exports.readAlbumsByArtistSearch = readAlbumsByArtistSearch;
const readAlbumsByDescriptionSearch = async (search) => {
    console.log('search param', search);
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.readAlbumsByDescriptionSearch, [search]);
};
exports.readAlbumsByDescriptionSearch = readAlbumsByDescriptionSearch;
const readAlbumsByAlbumId = async (albumId) => {
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.readAlbumsByAlbumId, [albumId]);
};
exports.readAlbumsByAlbumId = readAlbumsByAlbumId;
const createAlbum = async (album) => {
    // Matches: INSERT INTO albums(ALBUM_TITLE, ARTIST, DESCRIPTION, YEAR, IMAGE_NAME) VALUES(?,?,?,?,?)
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.createAlbum, [album.title, album.artist, album.description, album.year, album.image]);
};
exports.createAlbum = createAlbum;
const updateAlbum = async (album) => {
    // Matches: SET ALBUM_TITLE=?, ARTIST=?, DESCRIPTION=?, YEAR=?, IMAGE_NAME=? WHERE ID=?
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.updateAlbum, [album.title, album.artist, album.description, album.year, album.image, album.albumId]);
};
exports.updateAlbum = updateAlbum;
const deleteAlbum = async (albumId) => {
    // Remove child tracks first to satisfy FK constraint (tracks.albums_ID -> albums.ID)
    await (0, mysql_connector_1.execute)('DELETE FROM tracks WHERE albums_ID = ?', [albumId]);
    // Then delete the album
    return (0, mysql_connector_1.execute)(albums_queries_1.albumQueries.deleteAlbum, [albumId]);
};
exports.deleteAlbum = deleteAlbum;
//# sourceMappingURL=albums.dao.js.map