# personal-page

Personal portfolio: hero, work experience timeline, skills and a contact form (messages are stored in Firestore).
React 18, react-router 6, styled-components 6, bundled with Create React App.

```bash
npm install --legacy-peer-deps
npm start                # dev server on :3000
npm run build            # production build in build/
```

On Node 17+ the old webpack in react-scripts 5 may need `NODE_OPTIONS=--openssl-legacy-provider`.

- Visual patterns (typography, spacing, symmetry): [DESIGN.md](DESIGN.md)
- Page text: `src/content/`
- Firebase is loaded lazily (`src/firebase.js`, Firestore lite); the contact form writes `{name, email, message}`
  to the `emails` collection. Security rules live in the Firebase console, not in this repo.
- Hosting targets are defined in `firebase.json` / `.firebaserc`.
