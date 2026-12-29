import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import pin from '../assets/pin.png';
import search from '../assets/search.png';
import Category from '../components/Category';
import PostList from '../components/PostList';
import Footer from '../components/Footer';
import usePosts from '../hooks/usePosts';

function Home() {
    const { posts, loading } = usePosts({ max: 10 });   //  latest 10 requests

    return (<>
        <header className="header">
            <div className="header-row">
                <Link className="logo" to="/"><img src={logo} alt="りた" /></Link>

                <Link to="/postContent" className="search-link"><img src={search} alt="" />
                    <p>検索</p>
                </Link>
            </div>
            {/* 検索 */}
            <div className="search">
                <img src={pin} alt="" />
                <p>兵庫県 大温泉町</p>
            </div>

            {/* カテゴリー */}
            <Category />
        </header>

        <main className="main">
            {/* 募集リスト */}
            <section className="service">
                <PostList posts={posts} loading={loading} />
            </section>
        </main>

        <Footer />
    </>
    );
}

export default Home;
