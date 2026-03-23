import type { Product, Author } from "../../types";
import styles from "./Review.module.css";

interface ReviewProps {
  product: Product;
  author: Author
}

// I'm a "write everything thrice" kind of person, this kind of thing would get broken out into a helper
// function if we used it in multiple places
const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const Review = ({ product, author }: ReviewProps) => {
  return (
    <section className={styles.reviewSection}>
      <div className={`wrapper ${styles.authorContainer}`}>
        <img src={`../../assets/author-${author.imageUrl}`} alt="" className={styles.authorPhoto} />
        <div>
          <h2 className={styles.authorName}>{author.name}</h2>
          <p className={styles.authorLocation}>{author.location}</p>
        </div>
      </div>
      <div className="wrapper">
        <div className={styles.imageContainer}>
          <img src={`../../assets/product-${product.imageUrl}`} alt={product.title} />
        </div>
        <div className={styles.contentContainer}>
          <div className={styles.contentTitle}>
            <p className="bold">Review</p>
            <h1 className={styles.productName}>{product.title}</h1>
          </div>
          <div className={styles.contentRating}>
            <div className={styles.flexWrapper}>
              <div className={styles.productRatingScore}>
                <img src="../../assets/iconApprove.png" alt="" />
                <p><span className="bold">{product.rating}</span>/10</p>
              </div>
              <div>
                <p>Price on Amazon</p>
                <p className={`bold ${styles.price}`}>{intl.format(product.price)}</p>
              </div>
            </div>
            <a 
              href={product.affiliateLink} 
              className={styles.affiliateLink} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Buy on <span className="sr-only">Amazon</span>
              <img src="../../assets/affiliateAmazon.png" alt="" />
            </a>
          </div>
          <div className={styles.contentDetails}>
            <ul>
              <li className={styles.pros}><span className="bold">Pros </span>{product.pros}</li>
              <li className={styles.cons}><span className="bold">Cons </span>{product.cons}</li>
              <li className={styles.buy}><span className="bold">Buy? </span>{product.shouldBuy}</li>
            </ul>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
