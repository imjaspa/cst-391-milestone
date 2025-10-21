import { Router } from 'express';
import * as ArtistsController from './artists.controller';

const artistsRouter = Router();
artistsRouter
    .route('/artists')
    .get(ArtistsController.readArtists);

export default artistsRouter;