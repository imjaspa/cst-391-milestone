export const playlistQueries = {
  createPlaylist: `
    INSERT INTO \`playlists\` (\`users_ID\`, \`playlist_title\`, \`description\`, \`cover_image_url\`, \`is_public\`)
    VALUES (?,?,?,?,?)
  `,
  readPlaylistsBase: `
    SELECT
      \`ID\`               AS playlistId,
      \`users_ID\`         AS ownerId,
      \`playlist_title\`   AS title,
      COALESCE(\`description\`, '')       AS description,
      COALESCE(\`cover_image_url\`, '')   AS coverImage,
      COALESCE(\`is_public\`, 1)          AS isPublic,
      \`created_at\`       AS createdAt,
      \`updated_at\`       AS updatedAt
    FROM \`playlists\`
  `,
  readPlaylistById: `
    SELECT
      p.\`ID\`               AS playlistId,
      p.\`users_ID\`         AS ownerId,
      p.\`playlist_title\`   AS title,
      COALESCE(p.\`description\`, '')       AS description,
      COALESCE(p.\`cover_image_url\`, '')   AS coverImage,
      COALESCE(p.\`is_public\`, 1)          AS isPublic,
      p.\`created_at\`       AS createdAt,
      p.\`updated_at\`       AS updatedAt
    FROM \`playlists\` p
    WHERE p.\`ID\` = ?
    LIMIT 1
  `,
  updatePlaylist: `
    UPDATE \`playlists\`
    SET
      \`playlist_title\` = COALESCE(?, \`playlist_title\`),
      \`description\`    = COALESCE(?, \`description\`),
      \`cover_image_url\`= COALESCE(?, \`cover_image_url\`),
      \`is_public\`      = COALESCE(?, \`is_public\`)
    WHERE \`ID\` = ?
  `,
  deletePlaylist: `
    DELETE FROM \`playlists\`
    WHERE \`ID\` = ?
  `,
  // Items
  createItem: `
    INSERT INTO \`playlist_items\` (\`playlists_ID\`, \`tracks_ID\`, \`position\`)
    VALUES (?,?, COALESCE(?, 1))
  `,
  readItemsForPlaylist: `
    SELECT
      \`ID\`           AS itemId,
      \`playlists_ID\` AS playlistId,
      \`tracks_ID\`     AS songId,
      \`position\`     AS position,
      \`added_at\`     AS addedAt
    FROM \`playlist_items\`
    WHERE \`playlists_ID\` = ?
    ORDER BY \`position\` ASC, \`ID\` ASC
  `,
  updateItemPosition: `
    UPDATE \`playlist_items\`
    SET \`position\` = ?
    WHERE \`ID\` = ? AND \`playlists_ID\` = ?
  `,
  deleteItem: `
    DELETE FROM \`playlist_items\`
    WHERE \`ID\` = ? AND \`playlists_ID\` = ?
  `,
  // Admin helpers
  adminHidePlaylist: `
    UPDATE \`playlists\` SET \`is_public\` = 0
    WHERE \`ID\` = ?
  `
};
