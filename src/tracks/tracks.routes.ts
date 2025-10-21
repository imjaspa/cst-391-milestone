import { Router } from 'express';
import * as TracksController from './tracks.controller';

const router = Router();
router.get('/tracks/:albumId', TracksController.readTracks);
router.post('/tracks',        TracksController.createTrack);
router.put('/tracks',         TracksController.updateTrack);
export default router;
