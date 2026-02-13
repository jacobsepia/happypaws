import {
    collection,
    doc,
    addDoc,
    getDoc,
    getDocs,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    onSnapshot,
    serverTimestamp,
    limit,
} from 'firebase/firestore';
import { db } from './firebase';

// ==================== BOOKINGS ====================

export async function createBooking(bookingData) {
    const docRef = await addDoc(collection(db, 'bookings'), {
        ...bookingData,
        status: 'pending',
        createdAt: serverTimestamp(),
    });
    return docRef.id;
}

export async function getBookings() {
    const q = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getUserBookings(userId) {
    const q = query(
        collection(db, 'bookings'),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function updateBookingStatus(bookingId, status) {
    await updateDoc(doc(db, 'bookings', bookingId), { status });
}

// ==================== BLOG POSTS ====================

export async function createBlogPost(postData) {
    const docRef = await addDoc(collection(db, 'blogPosts'), {
        ...postData,
        createdAt: serverTimestamp(),
    });
    return docRef.id;
}

export async function getBlogPosts() {
    const q = query(collection(db, 'blogPosts'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getBlogPost(slug) {
    const q = query(collection(db, 'blogPosts'), where('slug', '==', slug), limit(1));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const d = snapshot.docs[0];
    return { id: d.id, ...d.data() };
}

export async function updateBlogPost(postId, data) {
    await updateDoc(doc(db, 'blogPosts', postId), data);
}

export async function deleteBlogPost(postId) {
    await deleteDoc(doc(db, 'blogPosts', postId));
}

// ==================== PETS ====================

export async function createPet(petData) {
    const docRef = await addDoc(collection(db, 'pets'), {
        ...petData,
        createdAt: serverTimestamp(),
    });
    return docRef.id;
}

export async function getPets() {
    const q = query(collection(db, 'pets'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function getPet(petId) {
    const d = await getDoc(doc(db, 'pets', petId));
    if (!d.exists()) return null;
    return { id: d.id, ...d.data() };
}

export async function updatePet(petId, data) {
    await updateDoc(doc(db, 'pets', petId), data);
}

export async function deletePet(petId) {
    await deleteDoc(doc(db, 'pets', petId));
}

// ==================== MESSAGES ====================

export async function sendMessage(conversationId, messageData) {
    await addDoc(collection(db, 'conversations', conversationId, 'messages'), {
        ...messageData,
        timestamp: serverTimestamp(),
    });
    // Update conversation's last message
    await updateDoc(doc(db, 'conversations', conversationId), {
        lastMessage: messageData.text,
        lastMessageAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
}

export async function getOrCreateConversation(userId, userName) {
    // Check for existing conversation
    const q = query(collection(db, 'conversations'), where('userId', '==', userId));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
        const d = snapshot.docs[0];
        return { id: d.id, ...d.data() };
    }
    // Create new conversation
    const docRef = await addDoc(collection(db, 'conversations'), {
        userId,
        userName,
        lastMessage: '',
        lastMessageAt: serverTimestamp(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, userId, userName };
}

export function subscribeToMessages(conversationId, callback) {
    const q = query(
        collection(db, 'conversations', conversationId, 'messages'),
        orderBy('timestamp', 'asc')
    );
    return onSnapshot(q, (snapshot) => {
        const messages = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        callback(messages);
    });
}

export async function getConversations() {
    const q = query(collection(db, 'conversations'), orderBy('updatedAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

// ==================== CONTACT FORM ====================

export async function submitContactForm(formData) {
    const docRef = await addDoc(collection(db, 'contacts'), {
        ...formData,
        read: false,
        createdAt: serverTimestamp(),
    });
    return docRef.id;
}

// ==================== AVAILABILITY ====================

export async function getBlockedDates() {
    const q = query(collection(db, 'availability'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => d.data().date); // Returns array of ISO date strings
}

export async function setBlockedDate(date) {
    // date should be YYYY-MM-DD string
    const q = query(collection(db, 'availability'), where('date', '==', date));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) return; // Already blocked

    await addDoc(collection(db, 'availability'), {
        date,
        createdAt: serverTimestamp(),
    });
}

export async function removeBlockedDate(date) {
    const q = query(collection(db, 'availability'), where('date', '==', date));
    const snapshot = await getDocs(q);
    snapshot.forEach(async (d) => {
        await deleteDoc(d.ref);
    });
}

export async function getOccupiedDates() {
    // 1. Get manually blocked dates
    const blocked = await getBlockedDates();

    // 2. Get confirmed bookings
    const q = query(collection(db, 'bookings'), where('status', '==', 'confirmed'));
    const snapshot = await getDocs(q);

    // Simple logic: Fetch ranges and expand them (naive approach for now)
    // For a real app, you'd want better range handling on the backend or smarter querying.
    // Here we'll return the raw booking objects and let the UI calculate the range overlaps.
    const bookings = snapshot.docs.map(d => ({
        start: d.data().startDate,
        end: d.data().endDate
    }));

    return { blocked, bookings };
}
