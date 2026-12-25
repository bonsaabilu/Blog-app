// The JSONPlaceholder API only returns Lorem-Ipsum style text, which is hard
// to read. We still fetch the posts from the API (ids, authors and the
// loading / error states), but we show our own meaningful English content
// for each post.
export const POST_CONTENT = {
  1: {
    title: 'Getting Started with React Hooks',
    body: 'Hooks let you use state and lifecycle features inside function components. In this post I walk through useState and useEffect with small, practical examples you can try right away. Once these two make sense, most of React becomes much easier.',
  },
  2: {
    title: 'Why Plain CSS Still Matters',
    body: 'Frameworks are convenient, but knowing the basics of CSS gives you full control over your layout. I share how I structure my stylesheets and keep class names clear and predictable. Good CSS habits pay off on every project you build.',
  },
  3: {
    title: 'Understanding the Fetch API',
    body: 'The fetch function is built into the browser and lets you request data from a server without extra libraries. We look at how to read the response, check for errors, and update the page once the data arrives. These patterns appear in almost every modern web app.',
  },
  4: {
    title: "A Beginner's Guide to React Router",
    body: 'React Router keeps a single page application feeling like a real multi-page site. Here I explain routes, links and URL parameters using simple examples. By the end you will know how to move between pages without a full reload.',
  },
  5: {
    title: 'Building a Study Routine That Works',
    body: 'Consistency beats cramming when you are learning to code. I describe the weekly routine that helped me balance lectures, practice and small projects. Small daily sessions added up faster than I expected.',
  },
  6: {
    title: 'JavaScript Array Methods You Should Know',
    body: 'Methods like map, filter and find are the backbone of everyday JavaScript. This post explains what each one returns and when to reach for it. A few of these can replace many lines of manual loops.',
  },
  7: {
    title: 'My First Month Learning Frontend',
    body: 'Starting out was overwhelming, but breaking topics into small pieces helped a lot. I share the mistakes I made and the resources that actually worked for me. If you are just beginning, you are not alone.',
  },
  8: {
    title: 'CSS Flexbox vs Grid: When to Use Which',
    body: 'Flexbox is great for arranging items in a row or column, while Grid shines for two-dimensional layouts. I compare both with side-by-side examples. Knowing when to use each one saves a lot of time.',
  },
  9: {
    title: 'How to Prepare for Technical Interviews',
    body: 'Technical interviews test how you think, not just what you memorise. I go through how I practise problems out loud and explain my reasoning step by step. Preparation and staying calm matter more than perfect answers.',
  },
  10: {
    title: 'Keeping Your Code Readable',
    body: 'Code is read far more often than it is written. I share a few habits, like meaningful names and small functions, that make projects easier to understand. Your future self will thank you.',
  },
  11: {
    title: 'Responsive Design Without a Framework',
    body: 'You do not need a heavy library to build layouts that work on phones and desktops. Media queries and flexible units go a long way. I show how I made this blog responsive with just a few rules.',
  },
  12: {
    title: 'From Tutorials to Real Projects',
    body: 'Tutorials are a great start, but you learn the most by building something of your own. I explain how I turn what I learn into small projects that I can actually finish. Each finished project teaches something a tutorial cannot.',
  },
}

export function getPostContent(id) {
  return POST_CONTENT[id] || null
}
