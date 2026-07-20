# React Portfolio App

This project is a React portfolio web application built with Vite and React 18. It extends the Practical 1 portfolio project by adding client-side routing and state management.

## Project Setup

- **Build Tool:** Vite (using the React JavaScript template)
- **Routing:** React Router DOM v6
- **Styling:** Plain CSS with CSS Variables for Dark/Light mode

## Installation and Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

## Routes Configuration

The application uses `BrowserRouter` and declarative `<Routes>` for navigation:

- `/` → **Home** (`src/pages/Home.jsx`): A welcome page introducing the portfolio.
- `/projects` → **Projects** (`src/pages/Projects.jsx`): A page showcasing portfolio projects.
- `/contact` → **Contact** (`src/pages/Contact.jsx`): A contact form page with a live preview feature.
- `*` → **NotFound** (`src/pages/NotFound.jsx`): A custom 404 fallback page for any undefined routes.

## State Management (`useState`)

This application utilizes React's `useState` hook to manage component-level state:

1. **Theme State (`App.jsx`)**: 
   - `const [theme, setTheme] = useState('light')`
   - Toggles between "light" and "dark" modes. It updates the root DOM element's class to apply a global CSS theme.
2. **Form Input State (`Contact.jsx`)**: 
   - `const [message, setMessage] = useState('')`
   - Creates a controlled textarea input. As the user types, the `message` state updates, rendering a live preview of the text and character count below the form.
3. **UI Visibility State (`Projects.jsx`)**:
   - `const [showDetails, setShowDetails] = useState(false)`
   - Toggles an information panel providing more context about the project when the user clicks the "Show Details" button.
