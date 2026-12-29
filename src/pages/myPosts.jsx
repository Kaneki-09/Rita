import React from 'react';
import useMyPosts from '../hooks/useMyPosts';
import PageHeader from '../components/PageHeader';
import PostList from '../components/PostList';
import Footer from '../components/Footer';

const MyPosts = () => {
    const { posts, loading } = useMyPosts();

    return (
        <>
            <PageHeader title="自分の投稿" to="/profile" />
            <section className="service">
                <PostList posts={posts} loading={loading} />
            </section>
            <Footer />
        </>
    );
};

export default MyPosts;
