# MY-REACT-APP

This is a simple React application built with Vite and styled using Bootstrap 5. It demonstrates basic form handling, API integration, and responsive layout techniques.

## Project Structure

```
MY-REACT-APP/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ControlledForm.jsx
│   │   ├── UncontrolledForm.jsx
│   │   └── Posts.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Getting Started

Install dependencies and start the development server:

```
npm install
npm run dev
```

## Components

### ControlledForm.jsx

A controlled form using React's `useState`. The input value is stored in component state and updated on every keystroke.

### UncontrolledForm.jsx

An uncontrolled form that accesses the input value directly from the DOM using `event.target.elements`.

### Posts.jsx

Fetches five posts from `https://jsonplaceholder.typicode.com/posts?_limit=5` with a simulated 3-second delay. It handles loading, error, and success states. A refresh button allows manual re-fetching.

## Styling

- Bootstrap 5 is used for layout and styling.
- Install Bootstrap via:

```
npm install bootstrap
```

- Import styles in `main.jsx`:

```js
import 'bootstrap/dist/css/bootstrap.min.css';
```

- The layout uses Bootstrap grid (`row`, `col-md-6`, `col-12`) and cards (`card`, `shadow-sm`).
- The entire app is wrapped in a centered container with `max-width: 960px` and vertical padding.
- The post section has a fixed `min-height` to prevent layout shifts during loading.

## Entry Point

The app is rendered into the `#root` element defined in `index.html` using:

```js
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
```