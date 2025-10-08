<template>
  <div class="progress">
    <div class="progress__top">
      <div class="album-info" v-if="currentTrack">
        <div class="album-info__name">{{ currentTrack.artist }}</div>
        <div class="album-info__track">{{ currentTrack.name }}</div>
      </div>
      <div class="progress__duration">{{ duration }}</div>
    </div>

    <div
      class="progress__bar"
      ref="progress"
      @click="$emit('progress-clicked', $event)"
    >
      <div class="progress__current" :style="{ width: barWidth }"></div>
    </div>

    <div class="progress__time">{{ currentTime }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Track } from '@/types'

interface Props {
  duration?: string
  currentTime?: string
  barWidth?: string
  currentTrack: Track
}

withDefaults(defineProps<Props>(), {
  duration: "00:00",
  currentTime: "00:00",
  barWidth: "0%"
})

const emit = defineEmits<{
  'progress-clicked': [event: MouseEvent]
}>()

const progress = ref<HTMLElement | null>(null)

// Expose refs for parent component access
defineExpose({
  $refs: {
    get progress() {
      return progress.value
    }
  }
})
</script>
