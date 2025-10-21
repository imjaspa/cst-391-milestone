import { RequestHandler } from 'express';
import { Track } from './tracks.model';
export declare const readTracks: RequestHandler<{
    albumId: string;
}>;
type CreateTrackBody = {
    albumId?: number | string;
    title?: string;
    number?: number | string;
    video?: string;
    lyrics?: string;
};
export declare const createTrack: RequestHandler<{}, {}, CreateTrackBody>;
/** PUT /tracks { trackId, title, number, video, lyrics } */
export declare const updateTrack: RequestHandler<{}, {}, Partial<Track>>;
export {};
//# sourceMappingURL=tracks.controller.d.ts.map