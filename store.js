// Koppeling met Firebase Firestore. De rest van de app praat alleen met window.plStore.
const V = '12.19.0';
const cfg = window.FIREBASE_CONFIG;
let api = null;
try {
  if (cfg && cfg.projectId) {
    const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
    const F = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`);
    const app = initializeApp(cfg);
    let fs;
    try {
      fs = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
    } catch (e) {
      fs = F.getFirestore(app);
    }
    api = {
      listen(key, coll, next, err) {
        return F.onSnapshot(
          F.collection(fs, 'h', key, coll),
          { includeMetadataChanges: true },
          s => next(s.docs.map(d => ({ id: d.id, data: d.data() })), s.metadata.fromCache),
          err
        );
      },
      set: (key, coll, id, data) => F.setDoc(F.doc(fs, 'h', key, coll, id), data),
      del: (key, coll, id) => F.deleteDoc(F.doc(fs, 'h', key, coll, id)),
    };
  }
} catch (e) {
  console.error('Firebase laden mislukt', e);
  api = null;
}
window.plStore = api;
window.dispatchEvent(new Event('plstore'));
