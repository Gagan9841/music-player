import type { Track, Lyric } from '@/types'

export class MusicPlayerService {
  private audio: HTMLAudioElement | null = null
  private tracks: Track[] = []
  public currentTrackIndex: number = 0
  private lyrics: Lyric[] = []
  private currentLyricIndex: number = -1

  // Event callbacks
  private onTimeUpdate?: () => void
  private onTrackEnd?: () => void
  private onLyricsUpdate?: (index: number) => void

  constructor() {
    // Only initialize audio on client-side
    if (import.meta.client) {
      this.initializeAudio()
    }
  }

  private initializeAudio(): void {
    if (import.meta.client && !this.audio) {
      this.audio = new Audio()
      this.setupAudioEvents()
    }
  }

  private setupAudioEvents(): void {
    if (!this.audio) return

    this.audio.ontimeupdate = () => {
      this.onTimeUpdate?.()
      this.updateLyrics()
    }

    this.audio.onloadedmetadata = () => {
      this.onTimeUpdate?.()
    }

    this.audio.onended = () => {
      this.onTrackEnd?.()
    }
  }

  // Getters
  get currentTrack(): Track | null {
    return this.tracks[this.currentTrackIndex] || null
  }

  get isPlaying(): boolean {
    return this.audio ? !this.audio.paused : false
  }

  get duration(): number {
    return this.audio?.duration || 0
  }

  get currentTime(): number {
    return this.audio?.currentTime || 0
  }

  get progress(): number {
    if (!this.audio || !this.audio.duration) return 0
    return (this.audio.currentTime / this.audio.duration) * 100
  }

  get currentLyrics(): Lyric[] {
    return this.lyrics
  }

  get activeLyricIndex(): number {
    return this.currentLyricIndex
  }

  // Setters
  setTracks(tracks: Track[]): void {
    this.tracks = tracks
    if (tracks.length > 0) {
      this.currentTrackIndex = 0
      // Ensure audio is initialized before loading track
      this.initializeAudio()
      this.loadTrack(0)
    }
  }

  setOnTimeUpdate(callback: () => void): void {
    this.onTimeUpdate = callback
  }

  setOnTrackEnd(callback: () => void): void {
    this.onTrackEnd = callback
  }

  setOnLyricsUpdate(callback: (index: number) => void): void {
    this.onLyricsUpdate = callback
  }

  // Playback controls
  play(): void {
    if (import.meta.client && this.audio && this.audio.paused) {
      this.audio.play()
    }
  }

  pause(): void {
    if (import.meta.client && this.audio && !this.audio.paused) {
      this.audio.pause()
    }
  }

  togglePlay(): void {
    if (import.meta.client && this.isPlaying) {
      this.pause()
    } else if (import.meta.client) {
      this.play()
    }
  }

  nextTrack(): void {
    if (this.tracks.length === 0) return
    this.currentTrackIndex = (this.currentTrackIndex + 1) % this.tracks.length
    this.initializeAudio()
    this.loadTrack(this.currentTrackIndex)
  }

  previousTrack(): void {
    if (this.tracks.length === 0) return
    this.currentTrackIndex = this.currentTrackIndex > 0 
      ? this.currentTrackIndex - 1 
      : this.tracks.length - 1
    this.initializeAudio()
    this.loadTrack(this.currentTrackIndex)
  }

  selectTrack(index: number): void {
    if (index >= 0 && index < this.tracks.length) {
      this.currentTrackIndex = index
      this.initializeAudio()
      this.loadTrack(index)
    }
  }

  seekTo(percentage: number): void {
    if (import.meta.client && this.audio && this.audio.duration) {
      this.audio.currentTime = (this.audio.duration * percentage) / 100
    }
  }

  // Track loading
  private async loadTrack(index: number): Promise<void> {
    if (!import.meta.client || !this.audio || !this.tracks[index]) return

    const track = this.tracks[index]
    this.audio.src = track.source
    this.audio.load()

    // Load lyrics for the track
    await this.loadLyrics(track.source)

    // Auto-play when ready
    this.audio.oncanplay = () => {
      this.audio?.play()
      this.audio!.oncanplay = null
    }
  }

  // Lyrics handling
  private async loadLyrics(trackSource: string): Promise<void> {
    if (!import.meta.client) return
    
    this.lyrics = []
    this.currentLyricIndex = -1

    const lrcPath = trackSource.substring(0, trackSource.lastIndexOf('.')) + '.lrc'

    try {
      const response = await fetch(lrcPath)
      if (!response.ok) throw new Error('LRC file not found')
      const lrcContent = await response.text()
      this.parseLRC(lrcContent)
    } catch {
      console.warn(`Lyrics file not found for: ${lrcPath}`)
    }
  }

  private parseLRC(lrcContent: string): void {
    this.lyrics = []
    const lines = lrcContent.split('\n')
    const regex = /\[(\d{2}):(\d{2})[.:](\d{2,3})\](.*)/

    for (const line of lines) {
      const match = line.match(regex)
      if (match) {
        const minutes = parseInt(match[1] || '0', 10)
        const seconds = parseInt(match[2] || '0', 10)
        const milliseconds = parseInt((match[3] || '0').padEnd(3, '0'), 10)
        const time = minutes * 60 + seconds + milliseconds / 1000
        const text = (match[4] || '').trim().replace(/"/g, '')

        if (text) {
          this.lyrics.push({ time, text })
        }
      }
    }
  }

  private updateLyrics(): void {
    if (!import.meta.client || !this.lyrics.length || !this.audio) return

    const newIndex = this.lyrics.findIndex((lyric: Lyric, index: number) => {
      const nextLyric = this.lyrics[index + 1]
      return this.audio!.currentTime >= lyric.time &&
        (!nextLyric || this.audio!.currentTime < nextLyric.time)
    })

    if (newIndex !== -1 && newIndex !== this.currentLyricIndex) {
      this.currentLyricIndex = newIndex
      this.onLyricsUpdate?.(newIndex)
    }
  }

  // Utility methods
  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = Math.floor(seconds % 60)
    const formattedMin = minutes < 10 ? '0' + minutes : minutes.toString()
    const formattedSec = remainingSeconds < 10 ? '0' + remainingSeconds : remainingSeconds.toString()
    return formattedMin + ':' + formattedSec
  }

  toggleFavorite(): void {
    if (this.currentTrack && this.tracks[this.currentTrackIndex]) {
      const track = this.tracks[this.currentTrackIndex]
      if (track) {
        track.favorited = !track.favorited
      }
    }
  }

  // Cleanup
  destroy(): void {
    if (import.meta.client && this.audio) {
      this.audio.pause()
      this.audio.src = ''
      this.audio = null
    }
  }
}
