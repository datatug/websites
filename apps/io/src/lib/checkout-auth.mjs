// Browser-only adapter. Firebase owns persistence and token refresh; this page
// neither stores nor renders an ID token.
export async function firebaseAuthAdapter(config) {
  const [{ initializeApp, getApps }, { getAuth, onIdTokenChanged, GoogleAuthProvider, signInWithPopup, signOut }] = await Promise.all([
    import('firebase/app'), import('firebase/auth'),
  ]);
  const app = getApps().find((item) => item.name === 'datatug-checkout') ?? initializeApp(config, 'datatug-checkout');
  const auth = getAuth(app);
  return {
    observe(callback) {
      return onIdTokenChanged(auth, (user) => callback(user ? { id: user.uid, email: user.email || 'Signed-in account' } : null));
    },
    async signIn() { await signInWithPopup(auth, new GoogleAuthProvider()); },
    async signOut() { await signOut(auth); },
    async token() { return auth.currentUser ? auth.currentUser.getIdToken() : null; },
  };
}
