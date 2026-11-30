# GameScope

A modern React web application for discovering and exploring video games using the [RAWG Video Games Database API](https://rawg.io/apidocs). Built with React, Vite, TailwindCSS, and Framer Motion.

[![CI](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/YOUR_REPO/actions/workflows/ci.yml)

## 🎮 Features

- **Game Search**: Search through thousands of games with real-time results
- **Game Discovery**: Browse popular and trending games
- **Detailed Game Information**: View comprehensive details including:
  - Full descriptions and metadata
  - Screenshots gallery
  - Game trailers and videos
  - Supported genres and platforms
  - Release dates and ratings
  - Developer and publisher information
- **Dark Mode**: Beautiful light and dark theme support
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Polished UI with Framer Motion animations
- **Pagination**: Easy navigation through large game collections

## 🚀 Live Demo

Visit the live application: [https://YOUR_USERNAME.github.io/YOUR_REPO](https://YOUR_USERNAME.github.io/YOUR_REPO)

## 🛠️ Tech Stack

- **React 19** - Modern UI library with functional components and hooks
- **Vite 7** - Fast build tool and development server
- **React Router 7** - Client-side routing and navigation
- **TailwindCSS 3** - Utility-first CSS framework
- **Framer Motion 12** - Animation library for smooth transitions
- **Axios** - Promise-based HTTP client
- **Vitest** - Fast unit testing framework
- **Testing Library** - React component testing utilities

## 📋 Prerequisites

- **Node.js** 18.x or higher
- **npm** or **yarn** or **pnpm**
- **RAWG API Key** (free) - [Get one here](https://rawg.io/apidocs)

## 🔧 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   cd YOUR_REPO
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure Environment Variables**

   Create a `.env` file in the root directory:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your RAWG API key:

   ```env
   VITE_RAWG_API_KEY=your_actual_api_key_here
   ```

   > **📌 Important**: Never commit your `.env` file to version control

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:5173](http://localhost:5173)

## 🔐 Security Notice: API Key Management

### ⚠️ For Repository Owners

**A RAWG API key was previously hardcoded in the source code and committed to git history.** While it has been removed from the current codebase, it remains accessible in the git history.

**Action Required:**

1. **Rotate the exposed API key immediately** by:
   - Visiting [RAWG API Settings](https://rawg.io/apidocs)
   - Generating a new API key
   - Updating your local `.env` file with the new key
   - If you're deploying to GitHub Pages, update the `RAWG_API_KEY` repository secret (see deployment instructions below)

2. The old key should be considered compromised and must be deactivated if possible

> **Note**: We intentionally did not rewrite git history to preserve the repository's integrity. The previously hardcoded RAWG key (in history before commit 61be875) must be rotated.

### 🔑 GitHub Pages Deployment & API Keys

RAWG API keys are **client-visible by design** - they are embedded in the JavaScript bundle sent to browsers. This is normal for client-side API keys. However, you should:

- Use RAWG's rate limiting and domain restrictions when available
- Monitor your API key usage on the RAWG dashboard
- Rotate keys periodically if you notice unusual activity
- For GitHub Pages deployment, the key is injected at build time from GitHub Actions secrets (see deployment workflow)

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:ui` | Open Vitest UI for interactive testing |
| `npm run test:coverage` | Generate test coverage report |

## 🧪 Testing

This project includes comprehensive tests using Vitest and Testing Library:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

Test coverage includes:
- Component rendering and interactions
- API service layer with mocked HTTP calls
- Error handling and edge cases
- User interactions and form submissions

## 🏗️ Project Structure

```
gamescope/
├── .github/
│   └── workflows/
│       ├── ci.yml              # CI pipeline (lint, test, build, security)
│       └── deploy.yml          # GitHub Pages deployment
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── __tests__/          # Component tests
│   │   ├── DarkModeToggle.jsx  # Theme switcher
│   │   ├── GameCard.jsx        # Individual game card
│   │   ├── GameList.jsx        # Grid of game cards
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Pagination.jsx      # Page navigation
│   │   ├── SearchBar.jsx       # Search input
│   │   └── TournamentTimeline.jsx
│   ├── pages/
│   │   ├── Home.jsx            # Main page with search
│   │   ├── GameDetails.jsx     # Game details view
│   │   └── GameDetailsNew.jsx
│   ├── services/
│   │   ├── __tests__/          # API service tests
│   │   └── gameAPI.js          # RAWG API integration
│   ├── test/
│   │   └── setup.js            # Test configuration
│   ├── App.jsx                 # Root component
│   ├── App.css                 # Global styles
│   ├── main.jsx                # App entry point
│   └── index.css               # Tailwind directives
├── .env.example                # Environment variables template
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js              # Vite + Vitest configuration
└── README.md
```

## 🚀 Deployment

### GitHub Pages

This project is configured for automatic deployment to GitHub Pages via GitHub Actions.

#### Setup Steps:

1. **Enable GitHub Pages** in your repository settings:
   - Go to Settings → Pages
   - Source: **GitHub Actions**

2. **Add the RAWG API Key secret**:
   - Go to Settings → Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `RAWG_API_KEY`
   - Value: Your RAWG API key

3. **Push to main branch**:
   ```bash
   git push origin main
   ```

The deploy workflow will automatically:
- Build the application with the API key injected from secrets
- Deploy to GitHub Pages
- Make your site available at `https://YOUR_USERNAME.github.io/YOUR_REPO`

> **Note**: Remember to update the `base` path in `vite.config.js` if your repository name changes:
> ```js
> export default defineConfig({
>   base: '/YOUR_REPO/',
>   // ...
> });
> ```

## 🎨 Customization

### Styling

The app uses TailwindCSS for styling. Customize the theme in `tailwind.config.js`:

```js
export default {
  theme: {
    extend: {
      colors: {
        // Add custom colors
      },
    },
  },
};
```

### API Configuration

All API calls are centralized in `src/services/gameAPI.js`. You can:
- Adjust page sizes
- Modify search parameters
- Add new API endpoints

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Game data provided by [RAWG Video Games Database API](https://rawg.io/)
- UI animations powered by [Framer Motion](https://www.framer.com/motion/)
- Icons and design inspired by modern gaming platforms

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ using React and Vite**
