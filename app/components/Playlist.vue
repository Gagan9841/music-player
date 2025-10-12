<template>
  <transition name="fade">
    <div class="playlist-overlay" @click.self="$emit('close')">
      <div class="playlist">
        <div class="playlist-header">
          <h3>Playlist</h3>
          <button @click="$emit('close')" class="close-header-btn">
            <Icon name="heroicons:x-mark" />
          </button>
        </div>

        <div class="search-container">
          <Icon name="heroicons:magnifying-glass" class="search-icon" />
          <input
            type="text"
            v-model="searchQuery"
            class="search-input"
            placeholder="Search songs or artists..."
          />
        </div>

        <div class="playlist-content">
          <ul v-if="filteredTracks.length > 0">
            <li
              v-for="{ track, originalIndex } in filteredTracks"
              :key="track.source"
              :class="{ playing: originalIndex === currentTrackIndex }"
              @click="$emit('track-selected', originalIndex)"
            >
              <div class="track-number">{{ originalIndex + 1 }}</div>
              <img :src="track.cover" class="playlist-cover" alt="cover" />
              <div class="playlist-info">
                <span class="playlist-title">{{ track.name }}</span>
                <span class="playlist-artist">{{ track.artist }}</span>
              </div>
              <div class="track-actions">
                <Icon 
                  v-if="originalIndex === currentTrackIndex" 
                  name="heroicons:speaker-wave" 
                  class="playing-icon" 
                />
                <Icon 
                  v-else-if="track.favorited" 
                  name="heroicons:heart-solid" 
                  class="favorite-icon" 
                />
              </div>
            </li>
          </ul>

          <div v-else class="no-results">
            <Icon name="heroicons:magnifying-glass" class="no-results-icon" />
            <p>No songs found matching your search.</p>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Track, FilteredTrack } from '@/types'

interface Props {
  tracks?: Track[]
  currentTrackIndex?: number
}

const props = withDefaults(defineProps<Props>(), {
  tracks: () => [],
  currentTrackIndex: 0
})

const emit = defineEmits<{
  close: []
  'track-selected': [index: number]
}>()

const searchQuery = ref<string>("")

const filteredTracks = computed((): FilteredTrack[] => {
  if (!searchQuery.value) {
    return props.tracks.map((track: Track, index: number) => ({
      track,
      originalIndex: index,
    }))
  }

  const query = searchQuery.value.toLowerCase()
  return props.tracks
    .map((track: Track, index: number) => ({ track, originalIndex: index }))
    .filter(({ track }: { track: Track }) => {
      const titleMatch = track.name.toLowerCase().includes(query)
      const artistMatch = track.artist.toLowerCase().includes(query)
      return titleMatch || artistMatch
    })
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.playlist-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.playlist {
  background: var(--card-bg);
  backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  padding: 24px;
  border-radius: 20px;
  width: 100%;
  max-width: 500px;
  max-height: 80vh;
  overflow: hidden;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
}

.playlist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.playlist h3 {
  color: var(--text-primary);
  font-family: 'Poppins', sans-serif;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.close-header-btn {
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.close-header-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-primary);
}

.search-container {
  position: relative;
  margin-bottom: 16px;
}

.search-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: var(--text-secondary);
  z-index: 1;
}

.search-input {
  width: 100%;
  padding: 12px 16px 12px 44px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  font-size: 14px;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: rgba(102, 126, 234, 0.5);
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-input::placeholder {
  color: var(--text-secondary);
}

.playlist-content {
  flex: 1;
  overflow-y: auto;
  padding-right: 8px;
}

.playlist-content::-webkit-scrollbar {
  width: 6px;
}

.playlist-content::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.playlist-content::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.playlist-content::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

.playlist ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.playlist li {
  display: flex;
  align-items: center;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.05);
}

.playlist li:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(4px);
}

.playlist li.playing {
  background: var(--primary-gradient);
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.track-number {
  width: 24px;
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
  margin-right: 12px;
}

.playlist li.playing .track-number {
  color: white;
}

.playlist-cover {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  margin-right: 16px;
  object-fit: cover;
}

.playlist-info {
  flex: 1;
}

.playlist-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 2px;
  display: block;
}

.playlist-artist {
  font-size: 12px;
  color: var(--text-secondary);
  display: block;
}

.track-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.playing-icon,
.favorite-icon {
  width: 16px;
  height: 16px;
}

.playing-icon {
  color: white;
}

.favorite-icon {
  color: #f5576c;
}

.no-results {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  color: var(--text-secondary);
  text-align: center;
}

.no-results-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.no-results p {
  font-size: 14px;
  margin: 0;
}
</style>
