import { OkPacket } from 'mysql';
import { execute } from '../services/mysql.connector';
import { Playlist, PlaylistItem, NewPlaylist, UpdatePlaylist } from './playlists.model';
import { playlistQueries } from './playlists.queries';

export const createPlaylist = async (p: NewPlaylist) => {
  try {
    const isPublic = typeof p.isPublic === 'number' ? p.isPublic : 1;
    return await execute<OkPacket>(playlistQueries.createPlaylist, [
      p.ownerId,
      p.title,
      p.description ?? null,
      p.coverImage ?? null,
      isPublic
    ]);
  } catch (error: any) {
    console.error('[playlists.dao][createPlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const readPlaylists = async (filters?: { ownerId?: number; isPublic?: number; }) => {
  try {
    const where: string[] = [];
    const params: any[] = [];
    if (typeof filters?.ownerId === 'number') { where.push('`users_ID` = ?'); params.push(filters.ownerId); }
    if (typeof filters?.isPublic === 'number') { where.push('`is_public` = ?'); params.push(filters.isPublic); }
    const sql = where.length
      ? playlistQueries.readPlaylistsBase + ' WHERE ' + where.join(' AND ')
      : playlistQueries.readPlaylistsBase;
    return await execute<Playlist[]>(sql, params);
  } catch (error: any) {
    console.error('[playlists.dao][readPlaylists][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const readPlaylistById = async (playlistId: number) => {
  try {
    const rows = await execute<Playlist[]>(playlistQueries.readPlaylistById, [playlistId]);
    const playlist = rows?.[0];
    if (!playlist) return { playlist: null, items: [] as PlaylistItem[] };
    const items = await execute<PlaylistItem[]>(playlistQueries.readItemsForPlaylist, [playlistId]);
    return { playlist, items };
  } catch (error: any) {
    console.error('[playlists.dao][readPlaylistById][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const updatePlaylist = async (p: UpdatePlaylist) => {
  try {
    return await execute<OkPacket>(playlistQueries.updatePlaylist, [
      p.title ?? null,
      p.description ?? null,
      p.coverImage ?? null,
      typeof p.isPublic === 'number' ? p.isPublic : null,
      p.playlistId
    ]);
  } catch (error: any) {
    console.error('[playlists.dao][updatePlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const deletePlaylist = async (playlistId: number) => {
  try {
    return await execute<OkPacket>(playlistQueries.deletePlaylist, [playlistId]);
  } catch (error: any) {
    console.error('[playlists.dao][deletePlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const createItem = async (playlistId: number, songId: number, position?: number) => {
  try {
    return await execute<OkPacket>(playlistQueries.createItem, [playlistId, songId, position ?? null]);
  } catch (error: any) {
    console.error('[playlists.dao][createItem][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const updateItemPosition = async (playlistId: number, itemId: number, position: number) => {
  try {
    return await execute<OkPacket>(playlistQueries.updateItemPosition, [position, itemId, playlistId]);
  } catch (error: any) {
    console.error('[playlists.dao][updateItemPosition][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const deleteItem = async (playlistId: number, itemId: number) => {
  try {
    return await execute<OkPacket>(playlistQueries.deleteItem, [itemId, playlistId]);
  } catch (error: any) {
    console.error('[playlists.dao][deleteItem][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const adminHidePlaylist = async (playlistId: number) => {
  try {
    return await execute<OkPacket>(playlistQueries.adminHidePlaylist, [playlistId]);
  } catch (error: any) {
    console.error('[playlists.dao][adminHidePlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};
