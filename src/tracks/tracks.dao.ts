import { OkPacket } from 'mysql';
import { execute } from '../services/mysql.connector';
import { Track } from './tracks.model';
import { trackQueries } from './tracks.queries';

export const readTracks = async (albumId: number) => {
  try {
    return await execute<Track[]>(trackQueries.readTracks, [albumId]);
  } catch (error: any) {
    console.error('[tracks.dao][readTracks][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const createTrack = async (track: Track, albumId: number) => {
  try {
    return await execute<OkPacket>(trackQueries.createTrack, [
      albumId,
      track.title,
      track.number,
      track.video,
      track.lyrics
    ]);
  } catch (error: any) {
    console.error('[tracks.dao][createTrack][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};

export const updateTrack = async (track: Track) => {
  try {
    return await execute<OkPacket>(trackQueries.updateTrack, [
      track.title,
      track.number,
      track.video,
      track.lyrics,
      track.trackId
    ]);
  } catch (error: any) {
    console.error('[tracks.dao][updateTrack][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    throw error;
  }
};
