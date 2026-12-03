# myFinancesApp

myFinancesApp is a personal finance tracker built with React and Firebase. Users can create an account, sign in, record transactions, view their own transaction history, and delete transactions.

## Features

- Email and password authentication
- User display names
- Protected dashboard routes
- Add named transactions with a dollar amount
- View transactions in reverse chronological order
- Delete transactions
- Real-time Firestore updates
- Responsive custom CSS

## Tech Stack

- React 19
- Vite 8
- React Router 7
- Firebase Authentication
- Cloud Firestore
- Firebase Hosting
- ESLint

## Prerequisites

- Node.js 20 or newer
- npm
- A Firebase project
- Firebase CLI for deployment (optional)

## Getting Started

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/Omoniyiv/finance_tracker.git
   cd finance_tracker
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local address printed by Vite, usually:

   ```text
   http://localhost:5173
   ```

The app is currently configured to use the Firebase project in `src/firebase/config.jsx`.

## Firebase Setup

To use your own Firebase project:

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Register a Web app.
3. Replace the `firebaseConfig` values in `src/firebase/config.jsx`.
4. Enable **Email/Password** authentication in Firebase Authentication.
5. Create a Cloud Firestore database.
6. Deploy or manually apply the rules in `firestore.rules`.

The application stores transactions in a `transactions` collection. Each transaction contains:

```text
name       - Transaction description
amount     - Transaction amount
uid        - ID of the user who created it
createdAt  - Firestore timestamp
```

If you use the Firebase CLI, connect this project to your Firebase project by updating `.firebaserc`, then deploy with:

```bash
npm install -g firebase-tools
firebase login
firebase use <your-project-id>
firebase deploy
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
src/
├── components/             Navigation bar
├── context/                Authentication context and reducer
├── firebase/               Firebase initialization
├── hooks/                  Authentication and Firestore hooks
├── pages/
│   ├── home/               Dashboard and transaction components
│   ├── login/              Login page
│   └── signup/             Registration page
├── App.jsx                 Application routes
├── index.css               Global styles
└── main.jsx                React entry point
```

## Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Authenticated | Transaction dashboard |
| `/login` | Logged-out | Sign in |
| `/signup` | Logged-out | Create an account |

## Build and Deployment

Build the app:

```bash
npm run build
```

The production files are generated in `dist`. `firebase.json` is configured to host the contents of `dist` and route unmatched requests to `index.html`, so the React Router routes work on Firebase Hosting.

To deploy only hosting:

```bash
firebase deploy --only hosting
```

To deploy Firestore rules and hosting together:

```bash
firebase deploy --only firestore:rules,hosting
```
