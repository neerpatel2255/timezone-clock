# Timezone Clock

A simple, responsive web application that displays the current time and allows users to switch between different timezones around the world.

Built using vanilla JavaScript, Day.js, MicroModal, and Vite, the project demonstrates real-time updates, timezone conversion, dynamic DOM manipulation, and browser-based data persistence.

## Features

- Real-time clock that updates every second.
- Automatic detection of the user's local timezone.
- Timezone selection through a modal.
- Dynamic generation of supported timezones.
- Instant time and date conversion.
- Automatic closing of the modal after timezone selection.
- Remembers the selected timezone using localStorage.
- Responsive design for desktop, tablet, and mobile devices.
- Simple and clean user interface.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and DOM manipulation |
| Day.js | Date formatting and timezone conversion |
| MicroModal | Accessible modal management |
| Vite | Development server and production build |
| npm | Package and dependency management |

## Project Structure

```text
timezone-clock/
├── public/
├── src/
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have a compatible version of Node.js and npm installed.

Check their installed versions:

```bash
node -v
npm -v
```

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project directory:

```bash
cd timezone-clock
```

3. Install the required dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the localhost URL displayed in your terminal.

## Available Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Generate a production build |
| `npm run preview` | Preview the production build |
| `npm audit` | Check for known dependency vulnerabilities |

## How It Works

1. The application detects the user's local timezone using Day.js.
2. The current time and date are displayed on the webpage.
3. JavaScript's `setInterval()` updates the clock every second.
4. MicroModal opens a timezone selection dialog.
5. The dropdown is populated dynamically using JavaScript's Internationalization API.
6. When a timezone is selected, Day.js converts the current time to that timezone.
7. The clock updates immediately, and the modal closes automatically.
8. The selected timezone is saved in localStorage and restored when the user revisits the webpage.

## Application Workflow

```mermaid
flowchart TD
    A[Open Application] --> B{Saved Timezone Exists?}
    B -->|Yes| C[Retrieve Saved Timezone]
    B -->|No| D[Detect Local Timezone]
    C --> E[Display Current Time and Date]
    D --> E
    E --> F[Update Clock Every Second]
    F --> G[Open Timezone Modal]
    G --> H[Select Timezone]
    H --> I[Save Timezone in localStorage]
    I --> J[Update Clock]
    J --> K[Close Modal]
    K --> F
```

## Key Concepts Learned

This project was developed as a practical exercise to understand modern JavaScript development and package management.

The main concepts explored include:

- npm package installation and dependency management.
- JavaScript ES modules.
- Functions and variable scope.
- DOM selection and manipulation.
- JavaScript event listeners.
- Real-time updates using setInterval().
- Date and timezone handling using Day.js.
- Third-party library integration.
- Dynamic HTML generation.
- Internationalization API.
- Browser storage using localStorage.
- CSS Flexbox and Media Queries.
- Frontend development using Vite.

## Production Build

To generate an optimized production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## Future Improvements

- Display multiple timezone clocks simultaneously.
- Add a searchable timezone dropdown.
- Implement dark and light themes.
- Add a 12-hour and 24-hour format toggle.
- Introduce an analog clock view.
- Add a world clock dashboard.
- Allow users to save favorite timezones.

## Resources

- [Day.js Documentation](https://day.js.org/)
- [MicroModal Documentation](https://micromodal.vercel.app/)
- [Vite Documentation](https://vite.dev/)
- [npm Documentation](https://docs.npmjs.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

## Author

**Neer Patel**

B.Tech Student | Aspiring Software Developer

Developed as a hands-on learning project to strengthen JavaScript,
frontend development, and npm package management skills.
