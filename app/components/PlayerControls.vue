<template>
  <div class="player-controls">
    <div
      class="player-controls__item -favorite"
      :class="{ active: isFavorited }"
      @click="$emit('favorite')"
    >
      <Icon :name="isFavorited ? 'heroicons:heart-solid' : 'heroicons:heart'" class="icon" />
    </div>

    <div class="player-controls__item" @click="$emit('toggle-playlist')">
      <Icon name="heroicons:queue-list" class="icon" />
    </div>

    <div class="player-controls__item" @click="$emit('prev')">
      <Icon name="heroicons:backward" class="icon" />
    </div>

    <div class="player-controls__item -xl js-play" @click="$emit('play')">
      <Icon 
        :name="isPlaying ? 'heroicons:pause' : 'heroicons:play'" 
        class="icon" 
      />
    </div>

    <div class="player-controls__item" @click="$emit('next')">
      <Icon name="heroicons:forward" class="icon" />
    </div>

    <a :href="trackUrl" target="_blank" class="player-controls__item">
      <Icon name="heroicons:link" class="icon" />
    </a>
  </div>
</template>

<script setup lang="ts">
interface Props {
  isPlaying?: boolean
  isFavorited?: boolean
  trackUrl?: string
}

withDefaults(defineProps<Props>(), {
  isPlaying: false,
  isFavorited: false,
  trackUrl: "#"
})

const emit = defineEmits<{
  play: []
  prev: []
  next: []
  favorite: []
  'toggle-playlist': []
}>()
</script>
