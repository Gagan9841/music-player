<template>
  <div class="player-cover">
    <transition-group :name="transitionName">
      <div
        class="player-cover__item"
        :key="currentCover"
        :style="{ backgroundImage: `url(${currentCover})` }"
      ></div>
    </transition-group>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Track, TransitionName } from '@/types'

interface Props {
  tracks: Track[]
  currentTrackIndex: number
  transitionName?: TransitionName
}

const props = withDefaults(defineProps<Props>(), {
  transitionName: 'scale-out'
})

const currentCover = computed((): string => {
  return props.tracks[props.currentTrackIndex]?.cover || '/img/default-cover.png'
})
</script>

<style scoped>
</style>


