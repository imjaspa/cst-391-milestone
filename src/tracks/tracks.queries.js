"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackQueries = void 0;
exports.trackQueries = {
    createTrack: `
    INSERT INTO \`tracks\` (\`albums_ID\`, \`track_title\`, \`number\`, \`videos_url\`, \`lyrics\`)
    VALUES (?,?,?,?,?)
  `,
    readTracks: `
    SELECT
      \`ID\`          AS trackId,
      \`track_title\` AS title,
      \`number\`      AS number,
      \`videos_url\`  AS video,
      \`lyrics\`      AS lyrics
    FROM \`tracks\`
    WHERE \`albums_ID\` = ?
  `,
    updateTrack: `
    UPDATE \`tracks\`
    SET \`track_title\` = ?, \`number\` = ?, \`videos_url\` = ?, \`lyrics\` = ?
    WHERE \`ID\` = ?
  `
};
//# sourceMappingURL=tracks.queries.js.map