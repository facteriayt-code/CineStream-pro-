
import { Movie } from './types';

export const INITIAL_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    thumbnailUrl: 'https://picsum.photos/seed/interstellar/800/450',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    category: 'Sci-Fi',
    duration: '2h 49m',
    year: 2014,
    rating: 'PG-13'
  },
  {
    id: '2',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    thumbnailUrl: 'https://picsum.photos/seed/batman/800/450',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    category: 'Action',
    duration: '2h 32m',
    year: 2008,
    rating: 'PG-13'
  },
  {
    id: '3',
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    thumbnailUrl: 'https://picsum.photos/seed/inception/800/450',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    category: 'Sci-Fi',
    duration: '2h 28m',
    year: 2010,
    rating: 'PG-13'
  },
  {
    id: '4',
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    thumbnailUrl: 'https://picsum.photos/seed/matrix/800/450',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    category: 'Action',
    duration: '2h 16m',
    year: 1999,
    rating: 'R'
  },
  {
    id: '5',
    title: 'Arrival',
    description: 'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world.',
    thumbnailUrl: 'https://picsum.photos/seed/arrival/800/450',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    category: 'Sci-Fi',
    duration: '1h 56m',
    year: 2016,
    rating: 'PG-13'
  },
  {
    id: '6',
    title: 'Dune',
    description: 'Feature adaptation of Frank Herbert\'s science fiction novel, about the son of a noble family entrusted with the protection of the most valuable asset and most vital element in the galaxy.',
    thumbnailUrl: 'https://picsum.photos/seed/dune/800/450',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    category: 'Sci-Fi',
    duration: '2h 35m',
    year: 2021,
    rating: 'PG-13'
  }
];
