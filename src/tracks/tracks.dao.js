"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTrack = exports.createTrack = exports.readTracks = void 0;
const mysql_connector_1 = require("../services/mysql.connector");
const tracks_queries_1 = require("./tracks.queries");
const readTracks = async (albumId) => {
    try {
        return await (0, mysql_connector_1.execute)(tracks_queries_1.trackQueries.readTracks, [albumId]);
    }
    catch (error) {
        console.error('[tracks.dao][readTracks][Error]', {
            code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
        });
        throw error;
    }
};
exports.readTracks = readTracks;
const createTrack = async (track, albumId) => {
    try {
        return await (0, mysql_connector_1.execute)(tracks_queries_1.trackQueries.createTrack, [
            albumId,
            track.title,
            track.number,
            track.video,
            track.lyrics
        ]);
    }
    catch (error) {
        console.error('[tracks.dao][createTrack][Error]', {
            code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
        });
        throw error;
    }
};
exports.createTrack = createTrack;
const updateTrack = async (track) => {
    try {
        return await (0, mysql_connector_1.execute)(tracks_queries_1.trackQueries.updateTrack, [
            track.title,
            track.number,
            track.video,
            track.lyrics,
            track.trackId
        ]);
    }
    catch (error) {
        console.error('[tracks.dao][updateTrack][Error]', {
            code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
        });
        throw error;
    }
};
exports.updateTrack = updateTrack;
//# sourceMappingURL=tracks.dao.js.map