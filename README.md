# Little Lemon - Meta Front-End Developer Capstone

Little Lemon is a React restaurant website built for the Meta Front-End Developer Capstone. It includes a responsive homepage, restaurant specials and testimonials, and a reservation flow with date-dependent availability, validation, and a confirmation page.

## Technology

- React and React Router
- Vite
- JavaScript and JSX
- CSS
- Jest and React Testing Library

## Requirements

- Node.js 20.19+ or 22.12+ (the Vite 8 runtime requirement)
- npm 9+ for the version 3 lockfile

The project does not declare a separate npm `engines` range. It was verified with Node.js 24.22.2 and npm 11.19.1.

## Install and run

```sh
git clone https://github.com/Evolutionary-Innovation/Meta-Frontend-Capstone-Project.git
cd Meta-Frontend-Capstone-Project
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Tests and production build

Run the complete Jest suite:

```sh
npm test -- --runInBand
```

Run ESLint:

```sh
npm run lint
```

Create a production build:

```sh
npm run build
```

Vite writes the production files to `dist/`. To serve that build locally, run `npm run preview`.

## Features

- Responsive homepage with navigation, restaurant introduction, specials, testimonials, and About section.
- Reservation form with date-dependent available times, required date and time, guest-count validation, and an optional occasion dropdown.
- Accessible landmarks, skip link, labeled controls, descriptive image text, keyboard-operable occasion selection, and visible validation feedback.
- Successful reservations open a confirmation page showing the submitted details.

## Coursera booking API

The supplied teaching API is loaded from `https://cdn.jsdelivr.net/gh/courseraap/capstone@main/api.js` in `index.html` before the application starts. The app uses its `fetchAPI` function to request available times and its `submitAPI` function to simulate submission. The API does not provide persistent reservation storage; the confirmation details are carried in client-side route state and are not retained after that state is lost.

## Project structure

```text
src/
  components/       Homepage sections and reusable booking UI
  data/             Specials and testimonial content
  pages/            Homepage, reservation, confirmation, and placeholder pages
  reducers/         Date-dependent booking availability
  assets/           Restaurant photography and logos
  Main.jsx          Routes and booking submission
  bookingDateValidation.js
  *.test.jsx        Jest tests colocated with the application code
test/               Jest setup and asset mocks
```

## Known limitations

- Availability and submission depend on the external Coursera teaching API and a network connection.
- Reservations are simulated and are not saved to a database.
- The About, Menu, Order Online, and Login routes are placeholder pages.
- Footer address, phone, and email details are placeholders; social profiles are not yet provided.
- No dedicated social-sharing image or favicon is included.
