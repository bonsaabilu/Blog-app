# Green Ink Blog

A small, responsive blog application built with React as part of the CSEC
Development Bootcamp (Session 4). Posts are loaded from the free
[JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) API.

## Features

- Home page that lists blog posts fetched from the API.
- Search posts by title while typing.
- Post details page for a single post.
- Controlled "New Post" form with validation.
- About page and a custom 404 page.
- Loading, error (with retry) and empty states.

## Technologies

- React (functional components + hooks)
- JavaScript (no TypeScript)
- React Router DOM
- The Fetch API
- Plain CSS

## Project structure

```
src/
  components/
    Header.jsx
    SearchBar.jsx
    PostCard.jsx
    PostList.jsx
  pages/
    Home.jsx
    PostDetails.jsx
    NewPost.jsx
    About.jsx
    NotFound.jsx
  utils/
    authors.js
    postContent.js
  App.jsx
  main.jsx
  index.css
  App.css
```

## Run the project locally

```bash
npm install
npm run dev
```

Then open the printed URL (for example http://localhost:5173) in your browser.

To create a production build:

```bash
npm run build
npm run preview
```
