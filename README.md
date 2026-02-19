# Netflix-style Movie App

A modern, production-ready front-end application with authentication (Signup & Login) and movie browsing using the OMDb API.

## Tech Stack

- **React.js** (functional components + hooks)
- **React Router v6**
- **Axios** (API calls)
- **CSS** (Netflix-style UI)
- **LocalStorage** (auth simulation)
- **Vite** (build tool)

## Features

- **Signup** – Full name, email (validated), password (min 8 chars, 1 uppercase, 1 number). Stored in localStorage; redirects to Login.
- **Login** – Email/password validated against localStorage. On success: `isAuthenticated=true` in localStorage, redirect to Home.
- **Protected route** – `/home` requires auth; unauthenticated users are redirected to `/login`.
- **Home** – Netflix-style dark theme, header with logo, search bar, logout.
- **OMDb integration** – Search movies, display as horizontal cards (poster, title, year). Click a movie to fetch full details (plot, genre, IMDb rating, director) in a modal.
- **Logout** – Clears auth from localStorage and redirects to Login.
- **Responsive** – Mobile, tablet, desktop. Loading states and error handling throughout.

## Project Structure

```
src/
  components/     # Reusable UI (Header, MovieCard, MovieModal, ProtectedRoute)
  pages/           # Signup, Login, Home
  services/        # api.js (OMDb)
  utils/           # auth.js (localStorage auth)
  App.jsx
  main.jsx
  index.css
```

## How to Run

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the dev server**

   ```bash
   npm start
   ```

   or

   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

4. **Sign up** at `/signup`, then **sign in** at `/login`, and use **Search** on the Home page to find movies.

## Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Routes

| Path     | Description                    | Protection   |
|----------|--------------------------------|--------------|
| `/signup`| Sign up form                   | Public       |
| `/login` | Sign in form                   | Public       |
| `/home`  | Movie search & browse          | Protected    |
| `/`      | Redirects to `/home`          | —            |

## OMDb API

- Base URL: `https://www.omdbapi.com/`
- API Key: `85e9751f` (in `src/services/api.js`)
- Search: `?s=query`
- Details: `?i=imdbID`
