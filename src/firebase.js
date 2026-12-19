// Firebase is loaded on demand (dynamic import) so it stays out of the initial bundle.
// Only Firestore "lite" is needed: the site just writes contact messages.
const firebaseConfig = {
  apiKey: "AIzaSyDMSh9oV1P8PMibrig7RI0ydL02t33IoQo",
  authDomain: "personal-6e47f.firebaseapp.com",
  databaseURL: "https://personal-6e47f.firebaseio.com",
  projectId: "personal-6e47f",
  storageBucket: "personal-6e47f.appspot.com",
  messagingSenderId: "566210077047",
  appId: "1:566210077047:web:647f2166781cd59eff8172",
};

let modulesPromise;

// Also called early (e.g. when the contact form is focused) to warm the chunks.
export function loadFirebase() {
  if (!modulesPromise) {
    modulesPromise = Promise.all([
      import("firebase/app"),
      import("firebase/firestore/lite"),
    ]).catch((error) => {
      modulesPromise = undefined; // allow a retry after a network failure
      throw error;
    });
  }
  return modulesPromise;
}

export async function saveContactMessage({ name, email, message }) {
  const [{ initializeApp, getApps }, { getFirestore, collection, addDoc }] =
    await loadFirebase();
  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  // Same collection and fields as before; security rules live in the Firebase console.
  return addDoc(collection(getFirestore(app), "emails"), { name, email, message });
}
