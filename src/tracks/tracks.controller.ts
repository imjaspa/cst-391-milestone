import { Request, Response, RequestHandler } from 'express';
import * as TracksDao from './tracks.dao';
import { OkPacket } from 'mysql';
import { Track } from './tracks.model';

export const readTracks: RequestHandler<{ albumId: string }> = async (req, res) => {
  try {
    const albumId = parseInt(req.params.albumId ?? '', 10);
    if (Number.isNaN(albumId)) return res.status(400).json({ message: 'Valid albumId is required' });

    const tracks = await TracksDao.readTracks(albumId);
    return res.status(200).json(tracks);
  } catch (error: any) {
    console.error('[tracks.controller][readTracks][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when fetching tracks' });
  }
};

type CreateTrackBody = {
  albumId?: number | string;
  title?: string;
  number?: number | string;
  video?: string;
  lyrics?: string;
};

export const createTrack: RequestHandler<{}, {}, CreateTrackBody> = async (req, res) => {
  try {
    const albumId = parseInt(String(req.body?.albumId ?? ''), 10);
    const number  = parseInt(String(req.body?.number  ?? ''), 10);
    const title   = (req.body?.title  ?? '').trim();
    const video   = (req.body?.video  ?? '').trim();
    const lyrics  = (req.body?.lyrics ?? '').trim();

    if (Number.isNaN(albumId)) return res.status(400).json({ message: 'Valid albumId is required' });
    if (!title)                 return res.status(400).json({ message: 'title is required' });
    if (Number.isNaN(number))   return res.status(400).json({ message: 'Valid track number is required' });

    const ok: OkPacket = await TracksDao.createTrack(
      { trackId: 0, title, number, video, lyrics } as Track,
      albumId
    );
    return res.status(200).json(ok);
  } catch (error: any) {
    console.error('[tracks.controller][createTrack][Error]', {
      code: error?.code, errno: error?.errno, sqlState: error?.sqlState, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when creating track' });
  }
};

/** PUT /tracks { trackId, title, number, video, lyrics } */
export const updateTrack: RequestHandler<{}, {}, Partial<Track>> = async (req, res) => {
  try {
    const trackId = parseInt(String(req.body?.trackId ?? ''), 10);
    if (Number.isNaN(trackId)) return res.status(400).json({ message: 'Valid trackId is required' });

    const track: Track = {
      trackId,
      title:  String(req.body?.title  ?? '').trim(),
      number: parseInt(String(req.body?.number ?? '0'), 10),
      video:  String(req.body?.video  ?? '').trim(),
      lyrics: String(req.body?.lyrics ?? '').trim()
    };

    const ok: OkPacket = await TracksDao.updateTrack(track);
    return res.status(200).json(ok);
  } catch (error: any) {
    console.error('[tracks.controller][updateTrack][Error]', {
      code: error?.code, errno: error?.errno, sqlMessage: error?.sqlMessage
    });
    return res.status(500).json({ message: 'There was an error when updating track' });
  }
};
