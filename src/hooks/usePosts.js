import { useEffect, useState } from 'react';
import { subscribePosts } from '../services/posts';

/** Live Posts for a page: { posts, loading, error } */
export default function usePosts({ category, max } = {}) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        // subscribePosts returns the unsubscribe function, whcih React calls
        // when the page closes or the category changes.
        return subscribePosts(
            {category, max},
            (data) => { setPosts(data); setLoading(false); },
            (err) => { console.error('Failed to load posts:', err); setError(err); setLoading(false); }
        );
    }, [category, max]);

    return { posts, loading, error };
}