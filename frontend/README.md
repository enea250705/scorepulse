# ScorePulse ⚽

A mobile-first live sports scores app built with React Native and Expo.

## Overview

ScorePulse is a comprehensive sports application that provides real-time match data, statistics, and personalized alerts. Built with modern React Native technologies and designed for mobile-first experiences.

## Features

### ✅ Implemented (Phase 1)
- **Live Matches Feed**: Real-time sports scores with auto-refresh
- **5 Tab Navigation**: Live, Fixtures, Favorites, Tables, Alerts
- **Match Details**: Comprehensive match information with timeline and stats
- **Teams & Standings**: League tables with team statistics
- **Favorites System**: Track favorite teams and players
- **Alert System**: Customizable notifications for match events
- **Search**: Global search across teams, players, and matches
- **Settings**: Theme, language, and notification preferences
- **Dark Theme**: Professional dark UI design
- **Cross-platform**: Works on iOS, Android, and Web
- **Offline Support**: Basic offline handling with cache
- **Mock Data**: Realistic football data for development

### 🔄 Coming Next (Phase 2)
- **Pulse Mode**: Live intensity visualization
- **Offline Catch-up Replay**: Missed events playback
- **Push Notifications**: Real-time alerts
- **Real API Integration**: Sports data providers
- **Advanced Stats**: xG, heat maps, player ratings
- **Multiple Sports**: Basketball, tennis, etc.

## Getting Started

### Prerequisites
- Node.js 18+
- Yarn or npm
- Expo CLI

### Installation

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Start the development server:**
   ```bash
   yarn start
   ```

3. **Run on devices:**
   - **Web**: Open the Metro bundler URL
   - **Mobile**: Scan QR code with Expo Go app
   - **iOS**: `yarn ios` (requires Xcode)
   - **Android**: `yarn android` (requires Android Studio)

## Tech Stack

- **Framework**: React Native with Expo SDK 53
- **Navigation**: Expo Router (file-based routing)
- **State Management**: Zustand with persistence
- **Data Fetching**: TanStack React Query
- **Storage**: AsyncStorage for cross-platform persistence
- **Styling**: Custom design system with TypeScript
- **Performance**: FlashList for optimized lists
- **Internationalization**: React i18next (EN/IT)

## Project Structure

```
src/
├── components/          # Reusable UI components
├── features/           # Feature-specific screens
├── data/               # Data layer & API adapters
├── state/              # Global state (Zustand)
├── design/             # Design system (colors, theme)
├── providers/          # React context providers
└── utils/             # Utility functions

app/                    # Expo Router screens
├── (tabs)/            # Tab navigation
├── match/             # Match details
└── modals/            # Modal screens
```

## Data Architecture

### MockAdapter (Current)
Uses comprehensive mock data with realistic football information:
- Live matches with real-time updates
- Teams from major European leagues
- Player statistics and ratings
- Match events and timeline

### Swapping to Real APIs
To integrate real sports data providers:

1. Create new adapter in `src/data/adapters/`
2. Implement the `DataAdapter` interface
3. Update the adapter factory in `src/data/adapters/index.ts`

Example:
```typescript
// Easy to swap later
import { SportmonksAdapter } from './SportmonksAdapter';
const apiAdapter = new SportmonksAdapter();
setDataAdapter(apiAdapter);
```

## Key Features

- **Real-time Updates**: Auto-refresh every 10-15 seconds
- **Favorites**: Persistent tracking of teams and players
- **Search**: Global search with debounced results
- **Responsive**: Mobile-first with 44px+ touch targets
- **Offline Ready**: Caching and offline detection
- **Type Safe**: Full TypeScript coverage

## Testing

```bash
# Unit tests (scaffold ready)
yarn test

# Manual testing checklist:
# 1. Navigate all tabs
# 2. Search functionality
# 3. Match details
# 4. Favorites system
# 5. Settings changes
```

## Roadmap

**Phase 2**: Real API integration, push notifications, Pulse Mode
**Phase 3**: Multiple sports, advanced stats, social features

---

**ScorePulse** - Your ultimate sports companion ⚡
