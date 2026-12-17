# 📺 StreamHub

A clean, modern single-page React application that displays a curated list of streaming/movie websites as clickable cards in a responsive grid. Built with Vite, React Router, and plain CSS with a dark theme.

---

## ✨ Features

- **Responsive Grid Layout** — Cards auto-fill and collapse to 1 column on mobile
- **Dark Theme** — Modern, minimal dark UI with purple accent (`#7c5cff`)
- **Client-Side Routing** — Navigate between Movies and Games without page reloads
- **JSON-Driven Data** — All links are loaded from a single `links.json` file
- **Sticky Navbar** — With active tab highlighting via `NavLink`
- **Hover Animations** — Cards lift and glow on hover
- **External Links** — "Visit" buttons open URLs in new tabs securely (`rel="noopener noreferrer"`)
- **404 Page** — Friendly catch-all for unknown routes

---

## 🛠 Tech Stack

| Technology          | Purpose                                     |
| ------------------- | ------------------------------------------- |
| React 18            | UI library (functional components + hooks)  |
| Vite                | Build tool & dev server                     |
| React Router DOM v6 | Client-side routing                         |
| Plain CSS           | Styling (no Tailwind, no styled-components) |
| JSON                | Data source for links                       |

---

## 📁 Folder Structure

```
streamhub/
├── public/
├── src/
│   ├── data/
│   │   └── links.json          # All streaming links (movies & games)
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky top navigation bar
│   │   ├── Navbar.css
│   │   ├── LinkCard.jsx        # Individual site card component
│   │   └── LinkCard.css
│   ├── pages/
│   │   ├── Movies.jsx          # Movies page — renders card grid
│   │   ├── Movies.css
│   │   ├── Games.jsx           # Games page — placeholder
│   │   └── Games.css
│   ├── App.jsx                 # Root component with routes
│   ├── App.css
│   ├── main.jsx                # Entry point (wraps App in BrowserRouter)
│   └── index.css               # Global styles & CSS reset
├── index.html
├── README.md
├── package.json
└── vite.config.js
```

---

## 🚀 How to Run Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

The app uses **HashRouter** for routing, so URLs will look like `/#/movies` and `/#/games`. This works perfectly with static file hosting.

To build for production:

```bash
npm run build
```

---

## 📝 How to Add New Links

Simply edit `src/data/links.js` and add a new entry to the `movies` array:

```js
const linksData = {
  movies: [
    { id: 1, name: "Aethoflix", url: "https://aethoflix.world/" },
    { id: 8, name: "New Site", url: "https://newsite.com/" },
  ],
};
```

**That's it!** The UI will update automatically — no code changes needed.

> **Important:** Each entry needs a unique `id`, a readable `name`, and a full `url` (including `https://`).

---

## 🎮 How to Add Games Later

1. Add entries to the `"games"` array in `src/data/links.json`:

```json
{
  "games": [
    { "id": 1, "name": "Cool Game Site", "url": "https://coolgames.com/" }
  ]
}
```

2. Update `src/pages/Games.jsx` to import and render them using the same `LinkCard` component:

```jsx
import LinkCard from "../components/LinkCard";
import linksData from "../data/links.json";

function Games() {
  const games = linksData.games;

  return (
    <main className="games-page">
      <div className="page-header">
        <h1 className="page-title">Games</h1>
      </div>
      {games.length > 0 ? (
        <div className="cards-grid">
          {games.map((game) => (
            <LinkCard key={game.id} name={game.name} url={game.url} />
          ))}
        </div>
      ) : (
        <div className="games-placeholder">
          <p>No games available yet. Coming soon!</p>
        </div>
      )}
    </main>
  );
}
```

---

## 📄 Adapting to a `.txt` File

If you prefer to store links in a plain text file (one URL per line) instead of JSON, you can use `fetch()`:

**Example `links.txt`:**

```
https://aethoflix.world/
https://thugtv.online/
https://bingr.one/home
```

**Example fetch logic:**

```jsx
import { useEffect, useState } from "react";

function Movies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/links.txt")
      .then((res) => res.text())
      .then((text) => {
        const lines = text.trim().split("\n").filter(Boolean);
        const parsed = lines.map((url, i) => ({
          id: i + 1,
          name: new URL(url).hostname.replace(/^www\./, ""),
          url: url.trim(),
        }));
        setMovies(parsed);
      });
  }, []);

  // ... render cards
}
```

---

## 📎 Quick Reference — Current Movie URLs

| #   | Name              | URL                             |
| --- | ----------------- | ------------------------------- |
| 1   | Aethoflix         | `https://aethoflix.world/`      |
| 2   | Thug TV           | `https://thugtv.online/`        |
| 3   | Bingr             | `https://bingr.one/home`        |
| 4   | Vidbox            | `https://vidbox.wtf/home`       |
| 5   | WatchOTT          | `https://watchott.org/`         |
| 6   | The OG Pirate Bot | `https://theogpiratebot.online` |
| 7   | 4Movie            | `https://4movie.in`             |

---

## License

MIT
