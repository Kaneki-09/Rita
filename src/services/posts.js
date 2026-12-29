import { 
    collection, doc, addDoc, getDoc, deleteDoc,
    query, where, orderBy, limit, onSnapshot, serverTimestamp,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '../config/firebase-config';

// The form's "type" choice -> the category the filters links use.
const CATEGORY_BY_TYPE = {
    'お手伝いを依頼する': 'お手伝い',
    'スキルを提供する': 'スキル',
    '物・スペースを貸し出し': '貸し出し',
    '仮': '仮',
};

/**
 * Turns a raw Firestore document into the shape the pages use.
 */
function normalizePost(id, data) {
    return {
        id,
        category: data.category ?? CATEGORY_BY_TYPE[data.title] ?? data.title ?? '',
        content: data.content ?? '',
        price: data.price ?? null,
        image: data.image ?? null,
        time: data.time ?? null,
        place: data.place ?? '',
        dates: Array.isArray(data.dates) ? data.dates : [],
        detail: data.detail ?? '',
        authorId: data.authorId ?? null,
        // Firestore store a Timestamp object; convert to a normal Date.
        createdAt: data.created_at?.toData?.() ?? null,
    };
}

/**
 * Live list of posts, newest first. Returns an "unsubscribe" function:
 * call it when the page closes, otherwise Firestore keeps sending updates
 * to a screen that no longer exists.
 *
 * Filtering by category AND sorting by created_at needs a composite index.
 * If the console shows an index error, open the link in the message.
 */
export function subscribePosts({ category, max } = {}, onData, onError) {
    const rules = [];
    if (category) rules.push(where('category', '==', category));
    rules.push(orderBy('created_at', 'desc'));
    if (max) rules.push(limit(max));

    return onSnapshot(
        query(collection(db, 'posts'), ...rules),
        (snap) => onData(snap.docs.map((d) => normalizePost(d.id, d.data()))),
        onError
    );
}

/** One post by id, or null if it doesn't exist. */
export async function getPost(id) {
    const snap = await getDoc(doc(db, 'posts', id));
    return snap.exists() ? normalizePost(snap.id, snap.data()) : null;
}

/**
 * Creates a post. If the photo can't be uploaded (for example Storage is
 * not set up yet), the post is still saved without a photo.
 */
export async function createPost(form, user) {
    let image = null;
    if (form.imageFile) {
        try {
            const fileRef = ref(storage, `posts/${user.uid}/${Date.now()}_${form.imageFile.name}`);
            await uploadBytes(fileRef, form.imageFile);
            image = await getDownloadURL(fileRef);
        } catch (err) {
            console.warn('Image upload failed, posting without a photo:', err.code);
        }
    }

    await addDoc(collection(db, 'posts'), {
        category: CATEGORY_BY_TYPE[form.type] ?? form.type,
        title: form.type, // kept so older code and data still match
        content: form.content,
        price: form.price,
        image,
        time: form.time,
        place: form.place,
        dates: form.dates,
        detail: form.detail,
        created_at: serverTimestamp(),
        authorId: user.uid,     //  the security rules use this to allow edit/delete
    });
}

/** Deletes a post and, if it has one, its photo. */
export async function deletePost(post) {
    await deleteDoc(doc(db, 'posts', post.id));
    if (post.image) {
        try{
            await deleteObject(ref(storage, post.image));   // accepts a download URL
        } catch (err) {
            console.warn('Could not delete the photo:', err.code);
        }
    }
}