<template>
  <div class="player-view">
    <div class="player">
      <div class="player__top">
        <AlbumCover
          :tracks="tracks"
          :current-track-index="currentTrackIndex"
          :transition-name="transitionName"
        />
        <LyricsDisplay
          :lyrics="lyrics"
          :current-lyric-index="currentLyricIndex"
        />
        <PlayerControls
          :is-playing="isPlaying"
          :is-favorited="isFavorited"
          :track-url="currentTrack?.url ?? '#'"
          @play="togglePlay"
          @prev="previousTrack"
          @next="nextTrack"
          @favorite="toggleFavorite"
          @toggle-playlist="togglePlaylist"
        />
      </div>
      <ProgressBar
        ref="progressBar"
        :duration="duration"
        :current-time="currentTime"
        :bar-width="`${progress}%`"
        :current-track="currentTrack!"
        @progress-clicked="handleProgressClick"
      />
    </div>

    <Playlist
      v-if="isPlaylistVisible"
      :tracks="tracks"
      :current-track-index="currentTrackIndex"
      @close="closePlaylist"
      @track-selected="selectTrack"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import AlbumCover from '@/components/AlbumCover.vue'
import PlayerControls from '@/components/PlayerControls.vue'
import ProgressBar from '@/components/ProgressBar.vue'
import LyricsDisplay from '@/components/LyricsDisplay.vue'
import Playlist from '@/components/Playlist.vue'
import { useMusicPlayer } from '@/composables/useMusicPlayer'
import { usePlaylist } from '@/composables/usePlaylist'
import type { Track } from '@/types'

// Template refs
const progressBar = ref<InstanceType<typeof ProgressBar> | null>(null)

// Composables
const {
  isPlaying,
  currentTrack,
  currentTrackIndex,
  duration,
  currentTime,
  progress,
  lyrics,
  currentLyricIndex,
  transitionName,
  isFavorited,
  initializeTracks,
  togglePlay,
  nextTrack,
  previousTrack,
  selectTrack,
  seekTo,
  toggleFavorite
} = useMusicPlayer()

const {
  tracks,
  isPlaylistVisible,
  setTracks,
  togglePlaylist,
  closePlaylist
} = usePlaylist()

const sampleTracks: Track[] = [
  {
    name: "Surga Cinta",
    artist: "Ada Band",
    cover: "/img/default-cover.png",
    source: "/mp3/01 - Ada Band - Surga Cinta.flac",
    url: "https://www.youtube.com/watch?v=...",
    favorited: true
  },
  {
    name: "Karena Wanita (Ingin Dimengerti)",
    artist: "Ada Band",
    cover: "/img/default-cover.png",
    source: "/mp3/03 - Ada Band - Karena Wanita (Ingin Dimengerti).flac",
    url: "https://www.youtube.com/watch?v=...",
    favorited: false
  },
  {
    name: "Aku Bukan Untukmu",
    artist: "Dewandaru Rock",
    cover: "/img/default-cover.png",
    source: "/mp3/DEWANDARU Rock Band KARANGAWEN DEMAK (AKU BKN UNTUKMU).mp3",
    url: "https://www.youtube.com/watch?v=...",
    favorited: false
  },
  {
    name: "Problema",
    artist: "Dewandaru Rock",
    cover: "/img/default-cover.png",
    source: "/mp3/DEWANDARU ROCK BAND on PROBLEMA.mp4.mp3",
    url: "https://www.youtube.com/watch?v=...",
    favorited: false
  },
]

const handleProgressClick = (e: MouseEvent): void => {
  if (!currentTrack.value || !progressBar.value) return
  
  const progress = progressBar.value.$refs?.progress
  if (!progress) return
  
  const rect = progress.getBoundingClientRect()
  const position = e.pageX - rect.left
  const percentage = (position / rect.width) * 100
  
  seekTo(Math.max(0, Math.min(100, percentage)))
}

// Lifecycle
onMounted(() => {
  setTracks(sampleTracks)
  initializeTracks(sampleTracks)
})
</script>

<style scoped>
.player-view {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.player {
  width: 100%;
  max-width: 400px;
  padding: 20px;
}

.player__top {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
</style>
