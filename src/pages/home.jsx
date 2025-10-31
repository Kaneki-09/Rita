import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import pin from '../assets/pin.png';
import search from '../assets/search.png';


function Home() {
    return (<>
        <header className="header">
            <div className="header-row">
                <Link className="logo" to="/"><img src={logo} alt="りた" /></Link>

                <Link to="/"><img src={search} alt="検索" />
                    <p>検索</p>
                </Link>
            </div>
            {/* 検索 */}
            <div className="search">
                <img src={pin} alt="pin" />
                <p>兵庫県 大温泉町</p>
            </div>



            {/* カテゴリー */}
            <section className="category">
                <article className="category-list">
                    {/* ↓ カテゴリーのアイコンとか ↓ */}
                    <Link to="/">
                        <div className="category-block"><img src="/tetudai.svg" alt="手伝う" />
                        <p>お手伝い</p>
                    </div>
                    </Link>
                    <Link to="/">
                        <div className="category-block"><img src="/sukiru.svg" alt="スキル" />
                        <p>スキル</p>
                    </div>
                    </Link>
                    <Link to="/">
                        <div className="category-block"><img src="/kasidasi.svg" alt="kasidasi" />
                        <p>貸し出し</p>
                    </div>
                    </Link>
                    <Link to="/">
                        <div className="category-block"><img src="/happa.svg" alt="仮" />
                        <p>仮</p>
                    </div>
                    </Link>
                </article>
            </section>
        </header>

        <main className="main">
        {/* 募集リスト */}
        <section className="service">
                <div className="service-list">
                <article className="service-block">
                    <div className="service-img-wrap">
                        <p>お手伝い</p>
                        <img src="https://placehold.jp/127x94.png" alt="" />
                    </div>
                    <div className="service-text">
                        <h1>庭の草むしり（30分〜）</h1>
                        <p>兵庫県大温泉町8k圏内</p>
                        <h2>¥800/30分</h2>
                    </div>
                </article>
                <article className="service-block">
                    <div className="service-img-wrap">
                        <p>お手伝い</p>
                        <img src="https://placehold.jp/127x94.png" alt="dummy" />
                    </div>
                    <div className="service-text">
                        <h1>庭の草むしり（30分〜）</h1>
                        <p>兵庫県大温泉町8k圏内</p>
                        <h2>¥800/30分</h2>
                    </div>
                </article>
                <article className="service-block">
                    <div className="service-img-wrap">
                        <p>お手伝い</p>
                        <img src="https://placehold.jp/127x94.png" alt="dummy" />
                    </div>
                    <div className="service-text">
                        <h1>庭の草むしり（30分〜）</h1>
                        <p>兵庫県大温泉町8k圏内</p>
                        <h2>¥800/30分</h2>
                    </div>
                </article>
                <article className="service-block">
                    <div className="service-img-wrap">
                        <p>お手伝い</p>
                        <img src="https://placehold.jp/127x94.png" alt="dummy" />
                    </div>
                    <div className="service-text">
                        <h1>庭の草むしり（30分〜）</h1>
                        <p>兵庫県大温泉町8k圏内</p>
                        <h2>¥800/30分</h2>
                    </div>
                </article>
                <article className="service-block">
                    <div className="service-img-wrap">
                        <p>お手伝い</p>
                        <img src="https://placehold.jp/127x94.png" alt="dummy" />
                    </div>
                    <div className="service-text">
                        <h1>庭の草むしり（30分〜）</h1>
                        <p>兵庫県大温泉町8k圏内</p>
                        <h2>¥800/30分</h2>
                    </div>
                </article>
                <article className="service-block">
                    <div className="service-img-wrap">
                        <p>お手伝い</p>
                        <img src="https://placehold.jp/127x94.png" alt="dummy" />
                    </div>
                    <div className="service-text">
                        <h1>庭の草むしり（30分〜）</h1>
                        <p>兵庫県大温泉町8k圏内</p>
                        <h2>¥800/30分</h2>
                    </div>
                </article>
            </div>
        </section>
        </main>

        {/* フッター */}
        <footer className="footer">
            <nav className="footer-nav">
                <Link to="/" className="nav-item"><img src="/home.svg" alt="ホーム" className="icon-img" /></Link>
                <Link to="/" className="nav-item btn-right"><img src="/karenda-.svg" alt="ホーム" className="icon-img" /></Link>

                <div className="nav-center">
                    <Link to='/newPosts' className="add-btn"><img src="/puras.svg" alt="" /></Link>
                </div>

                <Link to="/chat" className="nav-item btn-left"><img src="/to-ku.svg" alt="ホーム" className="icon-img" /></Link>
                <Link to='/profile' className="nav-item">
                    <img src="/ningen.svg" alt="ホーム" className="icon-img" />
                </Link>
            </nav>
        </footer>
    </>
    );
}

export default Home;