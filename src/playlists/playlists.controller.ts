import { RequestHandler } from 'express';
import * as PlaylistsDao from './playlists.dao';
import { OkPacket } from 'mysql';
import { NewPlaylist, UpdatePlaylist } from './playlists.model';

export const listPlaylists: RequestHandler = async (req, res) => {
  try {
    const ownerId = req.query.ownerId !== undefined ? parseInt(String(req.query.ownerId), 10) : undefined;
    const isPublic = req.query.public !== undefined ? (String(req.query.public) === 'true' ? 1 : 0) : undefined;
    const rows = await PlaylistsDao.readPlaylists({ ownerId, isPublic });
    return res.status(200).json(rows);
  } catch (error: any) {
    console.error('[playlists.controller][listPlaylists][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when listing playlists' });
  }
};

export const readPlaylist: RequestHandler<{ id: string }> = async (req, res) => {
  try {
    const id = parseInt(req.params.id ?? '', 10);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'Valid playlist id is required' });
    const data = await PlaylistsDao.readPlaylistById(id);
    if (!data.playlist) return res.status(404).json({ message: 'Playlist not found' });
    return res.status(200).json(data);
  } catch (error: any) {
    console.error('[playlists.controller][readPlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when reading playlist' });
  }
};

export const createPlaylist: RequestHandler = async (req, res) => {
  try {
    const payload: NewPlaylist = {
      ownerId: parseInt(String(req.body?.ownerId ?? ''), 10),
      title: String(req.body?.title ?? '').trim(),
      description: (req.body?.description !== undefined) ? String(req.body?.description).trim() : undefined,
      coverImage: (req.body?.coverImage !== undefined) ? String(req.body?.coverImage).trim() : undefined,
      isPublic: (req.body?.isPublic !== undefined) ? (String(req.body?.isPublic) === 'true' ? 1 : 0) : undefined
    };
    if (!payload.ownerId || !payload.title) return res.status(400).json({ message: 'ownerId and title are required' });
    const ok: OkPacket = await PlaylistsDao.createPlaylist(payload);
    return res.status(201).json(ok);
  } catch (error: any) {
    console.error('[playlists.controller][createPlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when creating playlist' });
  }
};

export const updatePlaylist: RequestHandler = async (req, res) => {
  try {
    const payload: UpdatePlaylist = {
      playlistId: parseInt(String(req.body?.playlistId ?? '0'), 10),
      title: (req.body?.title !== undefined) ? String(req.body?.title).trim() : undefined,
      description: (req.body?.description !== undefined) ? String(req.body?.description).trim() : undefined,
      coverImage: (req.body?.coverImage !== undefined) ? String(req.body?.coverImage).trim() : undefined,
      isPublic: (req.body?.isPublic !== undefined) ? (String(req.body?.isPublic) === 'true' ? 1 : 0) : undefined
    };
    if (!payload.playlistId) return res.status(400).json({ message: 'playlistId is required' });
    const ok: OkPacket = await PlaylistsDao.updatePlaylist(payload);
    return res.status(200).json(ok);
  } catch (error: any) {
    console.error('[playlists.controller][updatePlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when updating playlist' });
  }
};

export const deletePlaylist: RequestHandler<{ id: string }> = async (req, res) => {
  try {
    const id = parseInt(req.params.id ?? '', 10);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'Valid playlist id is required' });
    const ok: OkPacket = await PlaylistsDao.deletePlaylist(id);
    return res.status(200).json(ok);
  } catch (error: any) {
    console.error('[playlists.controller][deletePlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when deleting playlist' });
  }
};

// Items
export const addItem: RequestHandler<{ id: string }> = async (req, res) => {
  try {
    const playlistId = parseInt(req.params.id ?? '', 10);
    const songId = parseInt(String(req.body?.songId ?? ''), 10);
    const position = req.body?.position !== undefined ? parseInt(String(req.body?.position), 10) : undefined;
    if (Number.isNaN(playlistId) || Number.isNaN(songId)) {
      return res.status(400).json({ message: 'Valid playlist id and songId are required' });
    }
    const ok: OkPacket = await PlaylistsDao.createItem(playlistId, songId, position);
    return res.status(201).json(ok);
  } catch (error: any) {
    console.error('[playlists.controller][addItem][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when adding item to playlist' });
  }
};

export const updateItemPosition: RequestHandler<{ id: string; itemId: string }> = async (req, res) => {
  try {
    const playlistId = parseInt(req.params.id ?? '', 10);
    const itemId = parseInt(req.params.itemId ?? '', 10);
    const position = parseInt(String(req.body?.position ?? ''), 10);
    if ([playlistId, itemId, position].some(Number.isNaN)) {
      return res.status(400).json({ message: 'Valid playlist id, itemId and position are required' });
    }
    const ok: OkPacket = await PlaylistsDao.updateItemPosition(playlistId, itemId, position);
    return res.status(200).json(ok);
  } catch (error: any) {
    console.error('[playlists.controller][updateItemPosition][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when updating playlist item' });
  }
};

export const removeItem: RequestHandler<{ id: string; itemId: string }> = async (req, res) => {
  try {
    const playlistId = parseInt(req.params.id ?? '', 10);
    const itemId = parseInt(req.params.itemId ?? '', 10);
    if ([playlistId, itemId].some(Number.isNaN)) {
      return res.status(400).json({ message: 'Valid playlist id and itemId are required' });
    }
    const ok: OkPacket = await PlaylistsDao.deleteItem(playlistId, itemId);
    return res.status(200).json(ok);
  } catch (error: any) {
    console.error('[playlists.controller][removeItem][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when removing playlist item' });
  }
};

// Admin
export const adminHidePlaylist: RequestHandler<{ id: string }> = async (req, res) => {
  try {
    const id = parseInt(req.params.id ?? '', 10);
    if (Number.isNaN(id)) return res.status(400).json({ message: 'Valid playlist id is required' });
    const ok: OkPacket = await PlaylistsDao.adminHidePlaylist(id);
    return res.status(200).json(ok);
  } catch (error: any) {
    console.error('[playlists.controller][adminHidePlaylist][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when moderating playlist' });
  }
};
