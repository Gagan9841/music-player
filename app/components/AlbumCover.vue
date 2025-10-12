<template>
  <div class="player-cover">
    <transition-group :name="transitionName" tag="div">
      <div
        class="player-cover__item"
        :key="currentCover"
        :style="{ backgroundImage: `url(${currentCover})` }"
      >
        <div class="player-cover__overlay">
          <div class="player-cover__vinyl">
            <div class="player-cover__center"></div>
          </div>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Track, TransitionName } from '@/types'

interface Props {
  tracks?: Track[]
  currentTrackIndex?: number
  transitionName?: TransitionName
}

const props = withDefaults(defineProps<Props>(), {
  tracks: () => [],
  currentTrackIndex: 0,
  transitionName: 'scale-out'
})

const currentCover = computed((): string => {
  if (!props.tracks || props.tracks.length === 0 || !props.currentTrackIndex) {
    return '/img/default-cover.png'
  }
  return props.tracks[props.currentTrackIndex]?.cover || '/img/default-cover.png'
})
</script>

<style scoped>
.player-cover__overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: 20px;
}

.player-cover:hover .player-cover__overlay {
  opacity: 1;
}

.player-cover__vinyl {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    #333 0deg,
    #666 90deg,
    #333 180deg,
    #666 270deg,
    #333 360deg
  );
  display: flex;
  align-items: center;
  justify-content: center;
  animation: spin 3s linear infinite;
}

.player-cover__center {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #000;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>


