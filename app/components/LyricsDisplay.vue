<template>
  <div class="lyrics-container">
    <div class="lyrics-scroll" v-if="lyrics && lyrics.length > 0">
      <p
        v-for="(line, index) in lyrics"
        :key="index"
        :class="{ active: index === currentLyricIndex }"
        ref="lyricLines"
      >
        {{ line.text || "&nbsp;" }}
      </p>
    </div>
    <div class="no-lyrics" v-else>
      <Icon name="heroicons:musical-note" class="no-lyrics-icon" />
      <p>No lyrics available</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Lyric } from '@/types'

interface Props {
  lyrics?: Lyric[]
  currentLyricIndex?: number
}

const props = withDefaults(defineProps<Props>(), {
  lyrics: () => [],
  currentLyricIndex: -1
})

const lyricLines = ref<HTMLElement[]>([])

watch(() => props.currentLyricIndex, (newIndex: number) => {
  if (
    newIndex >= 0 &&
    lyricLines.value &&
    lyricLines.value[newIndex]
  ) {
    lyricLines.value[newIndex].scrollIntoView({
      behavior: "smooth",
      block: "center",
    })
  }
})
</script>

<style scoped>
.lyrics-container {
  height: 60px;
  overflow: hidden;
  text-align: center;
  margin: 20px 0;
  position: relative;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
}

.lyrics-container::before,
.lyrics-container::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 20px;
  z-index: 2;
  pointer-events: none;
}

.lyrics-container::before {
  top: 0;
  background: linear-gradient(to bottom, var(--card-bg), transparent);
}

.lyrics-container::after {
  bottom: 0;
  background: linear-gradient(to top, var(--card-bg), transparent);
}

.lyrics-scroll p {
  font-size: 14px;
  line-height: 1.6;
  padding: 4px 0;
  color: var(--text-secondary);
  transition: all 0.5s ease;
  font-weight: 400;
}

.lyrics-scroll p.active {
  color: var(--text-primary);
  font-weight: 600;
  transform: scale(1.05);
  text-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
}

.no-lyrics {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-secondary);
}

.no-lyrics-icon {
  width: 24px;
  height: 24px;
  margin-bottom: 8px;
  opacity: 0.5;
}

.no-lyrics p {
  font-size: 12px;
  font-style: italic;
}
</style>
