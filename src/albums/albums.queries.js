"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.albumQueries = void 0;
exports.albumQueries = {
    readAlbums: `
    SELECT 
      ID as albumId, 
      ALBUM_TITLE as title, 
      ARTIST as artist, 
      DESCRIPTION as description, 
      YEAR as year, 
      IMAGE_NAME as image
    FROM albums
  `,
    readAlbumsByArtist: `
    SELECT 
      ID as albumId, 
      ALBUM_TITLE as title, 
      ARTIST as artist, 
      DESCRIPTION as description, 
      YEAR as year, 
      IMAGE_NAME as image
    FROM albums
    WHERE ARTIST = ?
  `,
    readAlbumsByArtistSearch: `
    SELECT 
      ID as albumId, 
      ALBUM_TITLE as title, 
      ARTIST as artist, 
      DESCRIPTION as description, 
      YEAR as year, 
      IMAGE_NAME as image
    FROM albums
    WHERE ARTIST LIKE ?
  `,
    readAlbumsByDescriptionSearch: `
    SELECT 
      ID as albumId, 
      ALBUM_TITLE as title, 
      ARTIST as artist, 
      DESCRIPTION as description, 
      YEAR as year, 
      IMAGE_NAME as image
    FROM albums
    WHERE DESCRIPTION LIKE ?
  `,
    readAlbumsByAlbumId: `
    SELECT 
      ID as albumId, 
      ALBUM_TITLE as title, 
      ARTIST as artist, 
      DESCRIPTION as description, 
      YEAR as year, 
      IMAGE_NAME as image
    FROM albums
    WHERE ID = ?
  `,
    createAlbum: `
    INSERT INTO albums(ALBUM_TITLE, ARTIST, DESCRIPTION, YEAR, IMAGE_NAME)
    VALUES(?,?,?,?,?)
  `,
    updateAlbum: `
    UPDATE albums
    SET ALBUM_TITLE = ?, ARTIST = ?, DESCRIPTION = ?, YEAR = ?, IMAGE_NAME = ?
    WHERE ID = ?
  `,
    deleteAlbum: `
    DELETE FROM albums
    WHERE ID = ?
  `
};
//# sourceMappingURL=albums.queries.js.map