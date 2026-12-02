## Week 9 — React Advanced: CommunityHub Multi-Page Application

### Overview
This week, CommunityHub was upgraded into a responsive multi-page web application built with React Router, custom hooks, persistent storage, and live REST API integration.

### Core Features
- **Multi-Page Routing:** Navigation across 5 dedicated routes (`/`, `/posts`, `/posts/:id`, `/create`, `/about`) with `<BrowserRouter>`, `<Routes>`, `<Route>`, `<Link>`, and `<NavLink>`.
- **Dynamic Post Detail View:** Deep-linking support using `useParams()` to view individual posts fetched by ID or retrieved from local storage.
- **Custom React Hooks:**
  - `useFetch`: Manages asynchronous API calls to JSONPlaceholder with built-in `loading` and `error` states, plus `AbortController` cleanup to prevent memory leaks.
  - `useLocalStorage`: Automatically synchronizes state with browser storage so user-created posts and liked items persist across page reloads.
- **Local Post Creation:** Interactive form using `useNavigate()` to create new posts and instantly add them to the community feed.
- **Bonus Features:** Real-time debounced title/body search filter and persistent post liking.
- **Code Quality & Standards:** Built strictly with functional components, `useState`, and `useEffect` without external state management libraries or class components.

---

## Lighthouse Accessibility Audit

To ensure the platform is inclusive and usable for all users, an accessibility audit was conducted using Chrome DevTools Lighthouse.

- **Before Fixes Score:** 33 / 100
- **After Fixes Score:** 98 / 100

### Accessibility Fixes Applied
1. **Form Labels & Controls:** Added explicit `<label>` elements connected via `htmlFor` and `id` to all search inputs, post title fields, and body textareas.
2. **Color Contrast:** Darkened text colors (changed from light slate to `#111827`) and button contrast ratios to pass WCAG AA standards.
3. **Semantic Landmarks & Headings:** Restructured the application layout using HTML5 semantic elements (`<header>`, `<nav>`, `<main>`, `<article>`) and ensured a clean `<h1>` to `<h2>` heading hierarchy on every page.
4. **Interactive Navigation:** Ensured all links, buttons, and navigation controls have discernible accessible text and active state indicators.

---

## Team & Contribution (Week 9)

- **Contributor:** hope-cmd143
- **Lesson Exercises Path:** `frontend/src/exercises/hope-cmd143/`
- **Owned Modules / Features:** Custom hooks (`useFetch`, `useLocalStorage`), dynamic post routing (`/posts/:id`), responsive search & likes, and accessibility contrast fixes.