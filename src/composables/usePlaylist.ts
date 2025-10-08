import { ref, computed } from 'vue'
import type { Track, FilteredTrack } from '@/types'

export function usePlaylist() {
  const tracks = ref<Track[]>([])
  const isPlaylistVisible = ref<boolean>(false)
  const searchQuery = ref<string>('')

  // Computed properties
  const filteredTracks = computed((): FilteredTrack[] => {
    if (!searchQuery.value) {
      return tracks.value.map((track: Track, index: number) => ({
        track,
        originalIndex: index,
      }))
    }

    const query = searchQuery.value.toLowerCase()
    return tracks.value
      .map((track: Track, index: number) => ({ track, originalIndex: index }))
      .filter(({ track }: { track: Track }) => {
        const titleMatch = track.name.toLowerCase().includes(query)
        const artistMatch = track.artist.toLowerCase().includes(query)
        return titleMatch || artistMatch
      })
  })

  // Methods
  const setTracks = (newTracks: Track[]): void => {
    tracks.value = newTracks
  }

  const addTrack = (track: Track): void => {
    tracks.value.push(track)
  }

  const removeTrack = (index: number): void => {
    if (index >= 0 && index < tracks.value.length) {
      tracks.value.splice(index, 1)
    }
  }

  const togglePlaylist = (): void => {
    isPlaylistVisible.value = !isPlaylistVisible.value
  }

  const closePlaylist = (): void => {
    isPlaylistVisible.value = false
  }

  const setSearchQuery = (query: string): void => {
    searchQuery.value = query
  }

  const clearSearch = (): void => {
    searchQuery.value = ''
  }

  return {
    // State
    tracks,
    isPlaylistVisible,
    searchQuery,
    
    // Computed
    filteredTracks,
    
    // Methods
    setTracks,
    addTrack,
    removeTrack,
    togglePlaylist,
    closePlaylist,
    setSearchQuery,
    clearSearch
  }
}
