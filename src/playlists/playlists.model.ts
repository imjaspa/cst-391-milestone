export interface Playlist {
  playlistId: number;
  ownerId: number;
  title: string;
  description: string;
  coverImage: string;
  isPublic: number; 
  createdAt: string; 
  updatedAt: string; 
}

export interface PlaylistItem {
  itemId: number;
  playlistId: number;
  songId: number;
  position: number;
  addedAt: string; 
}

export interface NewPlaylist {
  ownerId: number;
  title: string;
  description?: string;
  coverImage?: string;
  isPublic?: number;
}

export interface UpdatePlaylist {
  playlistId: number;
  title?: string;
  description?: string;
  coverImage?: string;
  isPublic?: number;
}
