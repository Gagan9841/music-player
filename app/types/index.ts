export interface Track {
  name: string;
  artist: string;
  cover: string;
  source: string;
  url: string;
  favorited: boolean;
}

export interface Lyric {
  time: number;
  text: string;
}

export interface FilteredTrack {
  track: Track;
  originalIndex: number;
}

export interface ProgressBarRef {
  $refs: {
    progress: HTMLElement;
  };
}

export interface LyricsDisplayRef {
  $refs: {
    lyricLines: HTMLElement[];
  };
}

export type TransitionName = 'scale-in' | 'scale-out';

export interface PlayerState {
  audio: HTMLAudioElement | null;
  duration: string;
  currentTime: string;
  barWidth: string;
  isTimerPlaying: boolean;
  tracks: Track[];
  currentTrack: Track | null;
  currentTrackIndex: number;
  transitionName: TransitionName;
  lyrics: Lyric[];
  currentLyricIndex: number;
  isPlaylistVisible: boolean;
}
