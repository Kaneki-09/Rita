import React from 'react';
import { useParams } from 'react-router-dom';
import usePosts from '../hooks/usePosts';
import PageHeader from '../components/PageHeader';
import PostList from '../components/PostList';
import Category from '../components/Category';
import Footer from '../components/Footer';

const AllPosts = () => {
    const { category } = useParams();   //  already decoded by the router
    const { posts, loading } = usePosts({ category });

    return (
        <>
            <PageHeader title={category ? `${category}の投稿` : '投稿一覧'} to="/" />
            <Category title={category} />
            <section className="service">
                <PostList posts={posts} loading={loading} />
            </section>
            <Footer />
        </>
    );
};

export default AllPosts;
