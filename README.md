# Pokédex Lite

A modern, responsive web application for exploring and discovering Pokémon. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

### Mandatory Features ✅

- **Pokémon Listing**: Browse through a paginated list of Pokémon fetched from PokéAPI
- **Search**: Real-time search functionality to find Pokémon by name
- **Type Filtering**: Filter Pokémon by their types (Fire, Water, Grass, etc.)
- **Pagination**: Navigate through pages of Pokémon with Previous/Next controls
- **Favorites**: Mark your favorite Pokémon and persist them using localStorage
- **Detail View**: View detailed information about each Pokémon including:
  - Base stats (HP, Attack, Defense, etc.)
  - Abilities
  - Height and Weight
  - Type information
- **Responsive Design**: Fully responsive layout that works on mobile, tablet, and desktop

### Bonus Features ⭐

- **Animations**: Smooth animations using Framer Motion for:
  - Card hover effects
  - Modal transitions
  - Favorite button interactions
  - Page transitions
- **OAuth Authentication**: Login with Google or GitHub (NextAuth.js)
- **Server-Side Rendering**: Leverages Next.js App Router for optimal performance

## Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Authentication**: NextAuth.js
- **API**: PokéAPI (https://pokeapi.co/api/v2/)
- **State Management**: React Context API + localStorage

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pokedex-lite
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Set up OAuth authentication:
   - Copy `.env.local.example` to `.env.local`
   - Fill in your OAuth credentials for Google and/or GitHub
   - If you don't want to use OAuth, you can skip this step

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
pokedex-lite/
├── app/
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts          # OAuth setup
│   ├── components/
│   │   ├── ErrorMessage.tsx          # Error display component
│   │   ├── LoadingSpinner.tsx         # Loading indicator
│   │   ├── Pagination.tsx             # Page navigation
│   │   ├── PokemonCard.tsx            # Individual Pokémon card
│   │   ├── PokemonDetailModal.tsx     # Pokémon detail view
│   │   ├── PokemonGrid.tsx            # Grid layout for Pokémon
│   │   ├── SearchBar.tsx              # Search input component
│   │   └── TypeFilter.tsx             # Type filtering component
│   ├── layout.tsx                     # Root layout
│   ├── page.tsx                       # Main page (SSR)
│   └── globals.css                    # Global styles
├── context/
│   └── FavoritesContext.tsx           # Favorites state management
├── lib/
│   ├── api.ts                         # PokéAPI client functions
│   ├── types.ts                       # TypeScript type definitions
│   └── utils.ts                       # Utility functions
├── public/                            # Static assets
└── package.json                       # Dependencies
```

## Key Features Explained

### API Integration

The app uses PokéAPI to fetch Pokémon data. The API client (`lib/api.ts`) provides functions for:
- Fetching paginated lists of Pokémon
- Getting individual Pokémon details
- Searching by name
- Fetching type information

### State Management

- **Favorites**: Managed through React Context API with localStorage persistence
- **Search & Filters**: Client-side filtering for instant results
- **Pagination**: Server-side pagination for efficient data loading

### Responsive Design

The app uses Tailwind CSS with a mobile-first approach:
- **Mobile** (< 640px): Single column layout
- **Tablet** (640-1024px): 2 columns
- **Desktop** (> 1024px): 3-4 columns

### Performance Optimizations

- Server-Side Rendering (SSR) for initial page load
- Image optimization using Next.js Image component
- Debounced search to reduce API calls
- Efficient pagination to limit data fetching

## Challenges and Solutions

### Challenge 1: API Rate Limiting
**Solution**: Implemented client-side caching and debounced search to minimize API calls. Used pagination to fetch data in chunks rather than all at once.

### Challenge 2: Large Dataset Handling
**Solution**: Implemented pagination with 20 Pokémon per page. Only fetch full details for displayed Pokémon, not the entire list.

### Challenge 3: Type Filtering
**Solution**: Combined client-side filtering with API calls. Fetch types once on mount, then filter the current page's Pokémon client-side for instant results.

### Challenge 4: Responsive Images
**Solution**: Used Next.js Image component with proper sizing and remote patterns configuration for optimal image loading.

### Challenge 5: State Persistence
**Solution**: Implemented localStorage with error handling for private browsing mode. Used React Context to manage favorites state across components.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add environment variables if using OAuth
4. Deploy!

The app will be automatically deployed and you'll get a URL.

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Future Enhancements

- [ ] Add more detailed Pokémon information (evolution chain, moves, etc.)
- [ ] Implement comparison feature between Pokémon
- [ ] Add sorting options (by name, type, stats)
- [ ] Dark mode toggle (currently follows system preference)
- [ ] Export favorites list
- [ ] Add more animation effects

## License

This project is created as a frontend developer assignment.

## Acknowledgments

- [PokéAPI](https://pokeapi.co/) for providing the Pokémon data
- Next.js team for the amazing framework
- Framer Motion for smooth animations

