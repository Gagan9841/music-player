# Vue 3 Music Player with TypeScript

A modern, type-safe music player built with Vue 3, TypeScript, Composition API, and Vue Router. Features a clean, modular architecture with full TypeScript support, making it highly maintainable and scalable.

-----

## 🎶 Features

* **Background Audio Playback**: Continue listening even when the app is inactive
* **Playback Controls**: Play, pause, skip to the next track, and return to the previous track
* **Album Art Display**: View the album art for the currently playing song with smooth transitions
* **Progress Bar**: Interactive progress bar for seeking and time display
* **Song Information**: Display the artist and title of the currently playing song
* **Synced Lyrics**: Lyrics automatically scroll and highlight as the song plays
* **Searchable Playlist**: View all available songs with real-time search functionality
* **Favorites**: Mark songs as favorites with persistent state
* **TypeScript**: Full type safety and excellent developer experience
* **Modular Architecture**: Clean separation of concerns with services and composables

-----

## 🛠️ Technologies Used

* **Vue.js 3**: Progressive JavaScript framework with Composition API
* **TypeScript**: Type-safe JavaScript with excellent IDE support
* **Vue Router**: Client-side routing for scalable navigation
* **Vite**: Modern build tool with fast HMR and optimized bundles
* **Sass**: CSS preprocessor with advanced styling features
* **Composition API**: Modern Vue 3 reactive programming model
* **Service Layer Pattern**: Clean separation of business logic

-----

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js and npm (or Yarn) installed on your machine.

### Installation

1. **Cloning the Repository**

```bash
git clone https://github.com/Gagan9841/music-player.git
cd music-player
```

2. **Install Dependencies**

```bash
npm install
```

### Running the Project

To run the development server with TypeScript checking:

```bash
npm run dev
```

Open your browser and visit `http://localhost:5173` (or another port displayed in the terminal).

### Type Checking

To run TypeScript type checking without building:

```bash
npm run type-check
```

### Building for Production

To create an optimized production build with TypeScript compilation:

```bash
npm run build
```

This command will:
1. Run TypeScript type checking
2. Create a `dist` directory with all static files ready for deployment

-----

## 📁 Project Structure

```
musikplayer/
├── public/
│   ├── img/                    # Album cover images
│   ├── mp3/                    # Audio files
│   └── icons.svg               # SVG icons
├── src/
│   ├── assets/
│   ├── components/             # Reusable UI components
│   ├── composables/            # Composition API logic
│   ├── services/               # Business logic services
│   ├── types/                  # TypeScript type definitions
│   ├── views/                  # Page-level components
│   ├── router/                 # Vue Router configuration
│   ├── App.vue                 # Root component (router container)
│   └── main.ts                 # Application entry point
├── index.html
├── package.json
├── tsconfig.json               # TypeScript configuration
├── vite.config.js              # Vite configuration
└── env.d.ts                    # TypeScript environment declarations
```

-----

## 🧩 Architecture Overview

## 🎵 Adding New Music

To add a new song to the playlist, follow these steps:

1. **Add Audio File**: Place the audio file (`.mp3`, `.flac`, etc.) in the `public/mp3/` directory
2. **Add Lyrics** (Optional): Place a `.lrc` file with the same name as the audio file in `public/mp3/`
3. **Add Cover Art** (Optional): Place a cover image (`.png`, `.jpg`) in the `public/img/` directory
4. **Update Track List**: Open `src/views/PlayerView.vue` and add a new track object to the `sampleTracks` array:

```typescript
{
  name: "New Song Title",
  artist: "Artist Name", 
  cover: "/img/cover-filename.png",
  source: "/mp3/audio-filename.mp3",
  url: "https://www.youtube.com/watch?v=...", // Optional
  favorited: false
}
```

### LRC Lyrics Format
Lyrics files should follow the standard LRC format:
```
[00:12.50]First line of lyrics
[00:15.20]Second line of lyrics
[00:18.10]Third line of lyrics
```

> **Integration with YouTube and other music provider APIs is WIP.**

-----

-----

## 📄 License

This project is licensed under the MIT License (https://opensource.org/licenses/MIT).