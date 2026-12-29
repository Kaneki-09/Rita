import { auth } from '../config/firebase-config';
import usePosts from './usePosts';

// The signed-in user's own posts.
// ken: filters in the browser, fine for a small app -> add an authorId query + index if posts grow
export default function useMyPosts() {
    const { posts = [], loading } = usePosts();    //  [] if the list isn't there yet
    const mine = posts.filter((p) => p.authorId === auth.currentUser?.uid);
    return { posts: mine, loading };
}
