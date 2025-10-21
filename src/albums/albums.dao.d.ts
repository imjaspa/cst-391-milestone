import { OkPacket } from 'mysql';
import { Album } from './albums.model';
export declare const readAlbums: () => Promise<Album[]>;
export declare const readAlbumsByArtist: (artistName: string) => Promise<Album[]>;
export declare const readAlbumsByArtistSearch: (search: string) => Promise<Album[]>;
export declare const readAlbumsByDescriptionSearch: (search: string) => Promise<Album[]>;
export declare const readAlbumsByAlbumId: (albumId: number) => Promise<Album[]>;
export declare const createAlbum: (album: Album) => Promise<OkPacket>;
export declare const updateAlbum: (album: Album) => Promise<OkPacket>;
export declare const deleteAlbum: (albumId: number) => Promise<OkPacket>;
//# sourceMappingURL=albums.dao.d.ts.map