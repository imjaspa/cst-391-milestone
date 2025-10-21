import { Router } from 'express';
import * as PlaylistsController from './playlists.controller';

const router = Router();

// Public/user routes
router.get('/playlists',            PlaylistsController.listPlaylists);
router.get('/playlists/:id',        PlaylistsController.readPlaylist);
router.post('/playlists',           PlaylistsController.createPlaylist);
router.put('/playlists',            PlaylistsController.updatePlaylist);
  router.patch('/playlists/:id',      PlaylistsController.updatePlaylist);
router.delete('/playlists/:id',     PlaylistsController.deletePlaylist);

// Items
router.post('/playlists/:id/items',                 PlaylistsController.addItem);
router.patch('/playlists/:id/items/:itemId',        PlaylistsController.updateItemPosition);
router.delete('/playlists/:id/items/:itemId',       PlaylistsController.removeItem);

// Admin
router.patch('/admin/playlists/:id/hide', PlaylistsController.adminHidePlaylist);

export default router;
