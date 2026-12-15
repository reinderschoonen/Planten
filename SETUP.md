# Onze planten – installatie

Een gedeelde plantenapp: een website op GitHub Pages met een gratis Firebase-database. Wie de uitnodigingslink heeft, kan de app gebruiken zonder in te loggen.

## 1. Website (GitHub Pages)
1. Zet deze bestanden in een **openbare** GitHub-repository, bijvoorbeeld `planten`.
2. Ga naar **Settings → Pages**, kies bij *Source* "Deploy from a branch", branch `main` en map `/ (root)`, en klik op **Save**.
3. Na ongeveer een minuut staat de app op `https://<jouw-gebruikersnaam>.github.io/planten/`.

## 2. Database (Firebase, gratis)
1. Ga naar https://console.firebase.google.com en klik **Project maken**. Naam: `planten`. Google Analytics mag uit.
2. Kies links **Build → Firestore Database → Database maken**. Locatie: `eur3 (europe-west)`. Kies **productiemodus**.
3. Ga naar het tabblad **Regels**, vervang alles door de inhoud van `firestore.rules` en klik **Publiceren**.
4. Klik op het tandwiel → **Projectinstellingen** → *Jouw apps* → het web-icoon `</>`. Geef de app een bijnaam en klik **App registreren**. Firebase Hosting hoeft niet.
5. Kopieer het `firebaseConfig`-blok (apiKey, authDomain, projectId, …) naar `config.js`:
   ```js
   window.FIREBASE_CONFIG = { apiKey: "…", authDomain: "…", projectId: "…", storageBucket: "…", messagingSenderId: "…", appId: "…" };
   ```

## 3. In gebruik nemen
1. Open de website en kies **Nieuwe lijst starten**. Vul je naam in.
2. Kopieer de uitnodigingslink en stuur die naar je huisgenoot.
3. Tip: zet de website op je beginscherm (in Safari of Chrome: Delen → *Zet op beginscherm*).

## Veiligheid
Iedere lijst staat onder een lange, willekeurige sleutel in de link (`#k=…`). Wie de link niet heeft, kan de lijst niet vinden. Wie de link wel heeft, kan alles wijzigen. Deel hem dus alleen met je huisgenoot.
