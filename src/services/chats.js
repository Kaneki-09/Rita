import { doc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase-config';

/**
 * One chat per (request, person who contracts the owner.)
 * Because the id is fixed, pressing "chat" twice opens the same
 * conversation instead of creating a duplicate.
 */
export const makeChatId = (postId, requesterUid) => `${postId}_${requesterUid}`;

/**
 * Creates the chat if it doesn't exist yet and returns its id.
 * 
 * `merge: true` creates the document the first time and only refreshes
 * these fields afterwards. That avoids a read before the write, which
 * would be blocked by the security rules for a chat that doesn't exist yet.
 * 
 * `updatedAt` is not set here on purpose: the index query orders by it,
 * and Firestore leaves out documents without that feild, so a chat only 
 * appears in the inbox after the first message is sent.
 */
export async function openChat({ postId, post, user }) {
    const chatId = makeChatId(postId, user.uid);
    await setDoc(
        doc(db, 'chats', chatId),
        {
            postId,
            postTitle: post.content ?? '',
            participants: [post.authorId, user.uid],
        },
        { merge: true }
    );
    return chatId;
}