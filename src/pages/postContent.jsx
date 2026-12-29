import React, { useState } from 'react';
import usePosts from '../hooks/usePosts';
import PageHeader from '../components/PageHeader';
import PostList from '../components/PostList';
import Footer from '../components/Footer';

const PostContent = () => {
    const { posts, loading } = usePosts();
    const [search, setSearch] = useState('');     //  what is typed in the box
    const [keyword, setKeyword] = useState('');   //  what the search button applied

    // Posts are already loaded (live), so searching just filters them here.
    // ken: client-side search is fine for a small app -> move to a server query if it grows
    const results = keyword
        ? posts.filter((p) =>
            [p.content, p.place, p.category, p.detail].join(' ').toLowerCase().includes(keyword)
          )
        : posts;

    const applySearch = (e) => {
        e.preventDefault();
        setKeyword(search.trim().toLowerCase());
    };

    return (
        <>
            <PageHeader title="検索" to="/" />
            <form className="search-bar" onSubmit={applySearch}>
                <input
                    type="search"
                    placeholder="キーワードを入力"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="キーワード"
                />
                <button type="submit" className="btn-primary">検索</button>
                <button type="button" className="btn-ghost" onClick={() => { setSearch(''); setKeyword(''); }}>
                    リセット
                </button>
            </form>
            <section className="service">
                <PostList posts={results} loading={loading} />
            </section>
            <Footer />
        </>
    );
};

export default PostContent;
