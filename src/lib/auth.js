import { auth, db } from './firebase';

export async function signUp(email, password, displayName) {
    if (!auth) throw new Error('Firebase not initialized. Please configure .env.local');
    const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
    const { doc, setDoc } = await import('firebase/firestore');
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    await setDoc(doc(db, 'users', userCredential.user.uid), {
        email,
        displayName,
        role: 'owner',
        createdAt: new Date().toISOString(),
    });
    return userCredential.user;
}

export async function signIn(email, password) {
    if (!auth) throw new Error('Firebase not initialized. Please configure .env.local');
    const { signInWithEmailAndPassword } = await import('firebase/auth');
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
}

export async function signInWithGoogle() {
    if (!auth) throw new Error('Firebase not initialized. Please configure .env.local');
    const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
    const { doc, setDoc, getDoc } = await import('firebase/firestore');
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
    if (!userDoc.exists()) {
        await setDoc(doc(db, 'users', userCredential.user.uid), {
            email: userCredential.user.email,
            displayName: userCredential.user.displayName,
            role: 'owner',
            createdAt: new Date().toISOString(),
        });
    }
    return userCredential.user;
}

export async function signOutUser() {
    if (!auth) return;
    const { signOut } = await import('firebase/auth');
    await signOut(auth);
}

export function onAuthChange(callback) {
    if (!auth) {
        callback(null);
        return () => { };
    }
    const { onAuthStateChanged } = require('firebase/auth');
    return onAuthStateChanged(auth, callback);
}

const ADMIN_EMAILS = [
    'admin@happypaws.com',
    'jacobsepia@apxsolutions.ca',
].map(email => email.toLowerCase());

export async function getUserRole(user) {
    if (!user) return 'owner';

    // Check if the user's email is in the admin list
    const userEmail = user.email?.toLowerCase();
    if (userEmail && ADMIN_EMAILS.includes(userEmail)) {
        return 'admin';
    }

    if (!db) return 'owner';
    try {
        const { doc, getDoc } = await import('firebase/firestore');
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
            return userDoc.data().role;
        }
    } catch (error) {
        console.warn('Silent role check failure (expected for unauthorized users):', error.message);
    }
    return 'owner';
}
