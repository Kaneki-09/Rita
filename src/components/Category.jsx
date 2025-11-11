import { Link } from "react-router-dom";

function Category({title}){

  return (
    <section className="category">
      <article className="category-list">
        {/* Category links */}
        <Link to="/allPosts/お手伝い" className={`category-block ${title === "お手伝い" ? "active" : ""}`}>
          <img src="/tetudai.svg" alt="手伝う" />
          <p>お手伝い</p>
        </Link>
        <Link to="/allPosts/スキル" className={`category-block ${title === "スキル" ? "active" : ""}`}>
          <img src="/sukiru.svg" alt="スキル" />
          <p>スキル</p>
        </Link>
        <Link to="/allPosts/貸し出し" className={`category-block ${title === "貸し出し" ? "active" : ""}`}>
          <img src="/kasidasi.svg" alt="貸し出し" />
          <p>貸し出し</p>
        </Link>
        <Link to="/allPosts/仮" className={`category-block ${title === "仮" ? "active" : ""}`}>
          <img src="/happa.svg" alt="仮" />
          <p>仮</p>
        </Link>
      </article>
    </section>
  );
};

export default Category;