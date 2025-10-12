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
  currentTrack?: Track
}

const props = withDefaults(defineProps<Props>(), {
  duration: "00:00",
  currentTime: "00:00",
  barWidth: "0%",
  currentTrack: undefined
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

<style scoped>
.progress {
  width: 100%;
  margin-top: 24px;
}

.progress__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.album-info {
  flex: 1;
  text-align: left;
}

.album-info__name {
  font-family: 'Poppins', sans-serif;
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  line-height: 1.3;
}

.album-info__track {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 400;
  line-height: 1.3;
}

.progress__duration {
  font-family: 'Space Grotesk', monospace;
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.progress__bar {
  height: 6px;
  width: 100%;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.progress__bar:hover {
  height: 8px;
  background: rgba(255, 255, 255, 0.15);
}

.progress__current {
  height: 100%;
  background: var(--primary-gradient);
  border-radius: 3px;
  position: relative;
  transition: width 0.1s ease;
}

.progress__current::after {
  content: '';
  position: absolute;
  right: -6px;
  top: 50%;
  transform: translateY(-50%);
  width: 12px;
  height: 12px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.progress__bar:hover .progress__current::after {
  opacity: 1;
}

.progress__time {
  margin-top: 8px;
  font-family: 'Space Grotesk', monospace;
  font-size: 12px;
  color: var(--text-secondary);
  text-align: center;
}
</style>
