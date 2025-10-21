import { OkPacket } from 'mysql';
import { Track } from './tracks.model';
export declare const readTracks: (albumId: number) => Promise<Track[]>;
export declare const createTrack: (track: Track, albumId: number) => Promise<OkPacket>;
export declare const updateTrack: (track: Track) => Promise<OkPacket>;
//# sourceMappingURL=tracks.dao.d.ts.map