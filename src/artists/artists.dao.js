"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.readArtists = void 0;
const mysql_connector_1 = require("../services/mysql.connector");
const artists_queries_1 = require("./artists.queries");
const readArtists = async () => {
    return (0, mysql_connector_1.execute)(artists_queries_1.artistQueries.readArtists, []);
};
exports.readArtists = readArtists;
//# sourceMappingURL=artists.dao.js.map