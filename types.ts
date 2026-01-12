
export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  category: string;
  duration: string;
  year: number;
  rating: string;
  isUserUploaded?: boolean;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
  isLoggedIn: boolean;
}

export interface UploadedVideo {
  id: string;
  title: string;
  description: string;
  videoBlobUrl: string;
  thumbnailUrl: string;
  timestamp: number;
}
