# NewsHub

**A clean, responsive news discovery experience built with React.**

NewsHub brings headlines from news publishers into one place. Browse by topic, search for a subject, preview a story, and continue to the original publisher to read the full article.

---

## Project overview

NewsHub is a frontend project focused on presenting news in a clear, easy-to-use interface. It retrieves article data from the [GNews API](https://gnews.io/) and displays article previews with source and publication details.

The project is built as a single-page application. React Router handles navigation, and Tailwind CSS is used for the responsive layouts and styling.

## Features

| Feature | Description |
| --- | --- |
| Headlines | Browse general headlines from the home page. |
| Categories | Filter headlines by business, sports, technology, health, entertainment, or science. |
| Search | Find articles by keyword. |
| Article preview | View an article’s image, headline, publisher, publication date, and available preview text. |
| Original article link | Open the full story on its publisher’s website. |
| Informational pages | Read about NewsHub or use the contact form demo. |
| Responsive layout | Use the site on mobile, tablet, and desktop screens. |

## Pages

| Path | Page |
| --- | --- |
| `/` | Home, headlines, categories, and search |
| `/news/:id` | Article preview and link to the original publisher |
| `/about` | About NewsHub and its news sources |
| `/contact` | Feedback form demonstration |

## Technology

| Tool | Role |
| --- | --- |
| React | User interface |
| Vite | Local development and production builds |
| React Router | Client-side page navigation |
| Tailwind CSS | Layout and styling |
| Axios | Requests to the news API |
| React Icons | Interface icons |
| React Toastify | In-app notifications |

## Getting started

### Requirements

Install [Node.js](https://nodejs.org/) and npm. You will also need a GNews API key for the headlines and search features.

### Install dependencies

From the project directory, run:

```bash
npm install
```

### Configure the API

Create a `.env` file in the project root and add your GNews credentials:

```env
VITE_API_KEY=your_gnews_api_key
VITE_BASE_URL=https://gnews.io/api/v4
```

Keep `.env` out of version control. The project’s `.gitignore` already excludes it. Vite includes variables prefixed with `VITE_` in the browser build, so the API key is visible to site visitors. For a public deployment, use a server-side proxy and apply the API provider’s key restrictions.

### Start the development server

```bash
npm run dev
```

Vite prints the local address in the terminal after the server starts.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run Oxlint on the project. |

## Article previews and API notes

NewsHub displays the article information returned by GNews and links to the publisher for the complete story. The amount of article text available depends on the GNews plan; the Free plan returns up to 250 characters of article content. See the [GNews pricing and plan details](https://gnews.io/pricing) before deploying or changing API usage.

The Free plan also limits browser CORS access to localhost. A deployed frontend may need a server-side proxy or a plan that allows requests from the deployed origin. See the [GNews documentation](https://docs.gnews.io/).

The Contact page is currently a frontend demonstration. It validates the form in the browser, but messages are not sent or stored.

## Project structure

```text
src/
├── assets/       Images and starter assets
├── components/   Shared navigation, cards, search, and UI components
├── pages/        Home, article preview, About, Contact, and 404 pages
├── services/     News API requests
├── App.jsx       Routes and shared page layout
└── main.jsx      React application entry point
public/           Static icons and favicon
```

## Content and attribution

NewsHub is a news browsing interface, not a newsroom or original publisher. Article previews, images, and source details come from GNews. Full stories remain on their original publishers’ websites.
