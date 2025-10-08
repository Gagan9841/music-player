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
      <p>Lirik tidak tersedia.</p>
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
  height: 54px;
  overflow: hidden;
  text-align: center;
  color: #71829e;
  margin-top: 20px;
  position: relative;
}

.lyrics-container::before,
.lyrics-container::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 15px;
  z-index: 1;
}

.lyrics-container::before {
  top: 0;
  background: linear-gradient(to bottom, #eef3f7, transparent);
}

.lyrics-container::after {
  bottom: 0;
  background: linear-gradient(to top, #eef3f7, transparent);
}

.lyrics-scroll p {
  font-size: 16px;
  line-height: 1.5;
  padding: 2px 0;
  opacity: 0.5;
  transition: all 0.5s ease;
}

.lyrics-scroll p.active {
  font-weight: bold;
  opacity: 1;
  color: #532ab9;
  transform: scale(1.1);
}

.no-lyrics p {
  line-height: 54px;
  opacity: 0.6;
}
</style>
