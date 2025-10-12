import { ref, computed, onMounted, onUnmounted } from 'vue'
import { MusicPlayerService } from '@/services/MusicPlayerService'
import type { Track, Lyric, TransitionName } from '@/types'

export function useMusicPlayer() {
  // Service instance
  const musicPlayer = new MusicPlayerService()

  // Reactive state
  const isPlaying = ref<boolean>(false)
  const currentTrack = ref<Track | null>(null)
  const currentTrackIndex = ref<number>(0)
  const duration = ref<string>('00:00')
  const currentTime = ref<string>('00:00')
  const progress = ref<number>(0)
  const lyrics = ref<Lyric[]>([])
  const currentLyricIndex = ref<number>(-1)
  const transitionName = ref<TransitionName>('scale-out')

  // Computed properties
  const isFavorited = computed(() => currentTrack.value?.favorited ?? false)

  // Initialize tracks
  const initializeTracks = (tracks: Track[]): void => {
    musicPlayer.setTracks(tracks)
    currentTrack.value = musicPlayer.currentTrack
    currentTrackIndex.value = musicPlayer.currentTrackIndex
  }

  // Playback controls
  const play = (): void => {
    musicPlayer.play()
    isPlaying.value = true
  }

  const pause = (): void => {
    musicPlayer.pause()
    isPlaying.value = false
  }

  const togglePlay = (): void => {
    musicPlayer.togglePlay()
    isPlaying.value = musicPlayer.isPlaying
  }

  const nextTrack = (): void => {
    transitionName.value = 'scale-out'
    musicPlayer.nextTrack()
    updateCurrentTrack()
  }

  const previousTrack = (): void => {
    transitionName.value = 'scale-in'
    musicPlayer.previousTrack()
    updateCurrentTrack()
  }

  const selectTrack = (index: number): void => {
    musicPlayer.selectTrack(index)
    updateCurrentTrack()
  }

  const seekTo = (percentage: number): void => {
    musicPlayer.seekTo(percentage)
  }

  const toggleFavorite = (): void => {
    musicPlayer.toggleFavorite()
    // Update the current track reference
    if (currentTrack.value) {
      currentTrack.value.favorited = !currentTrack.value.favorited
    }
  }

  // Update current track info
  const updateCurrentTrack = (): void => {
    currentTrack.value = musicPlayer.currentTrack
    currentTrackIndex.value = musicPlayer.currentTrackIndex
    lyrics.value = musicPlayer.currentLyrics
    currentLyricIndex.value = musicPlayer.activeLyricIndex
  }

  // Update time display
  const updateTimeDisplay = (): void => {
    duration.value = musicPlayer.formatTime(musicPlayer.duration)
    currentTime.value = musicPlayer.formatTime(musicPlayer.currentTime)
    progress.value = musicPlayer.progress
  }

  // Setup event handlers
  const setupEventHandlers = (): void => {
    musicPlayer.setOnTimeUpdate(() => {
      updateTimeDisplay()
      isPlaying.value = musicPlayer.isPlaying
    })

    musicPlayer.setOnTrackEnd(() => {
      nextTrack()
    })

    musicPlayer.setOnLyricsUpdate((index: number) => {
      currentLyricIndex.value = index
    })
  }

  // Lifecycle
  onMounted(() => {
    // Only setup event handlers on client-side
    if (import.meta.client) {
      setupEventHandlers()
    }
  })

  onUnmounted(() => {
    musicPlayer.destroy()
  })

  return {
    // State
    isPlaying,
    currentTrack,
    currentTrackIndex,
    duration,
    currentTime,
    progress,
    lyrics,
    currentLyricIndex,
    transitionName,
    
    // Computed
    isFavorited,
    
    // Methods
    initializeTracks,
    play,
    pause,
    togglePlay,
    nextTrack,
    previousTrack,
    selectTrack,
    seekTo,
    toggleFavorite,
    updateCurrentTrack
  }
}
