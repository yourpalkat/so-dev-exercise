import type { Product, Author } from "../../types";
import styles from "./Review.module.css";

interface ReviewProps {
  product: Product;
  author: Author
}

export const Review = ({ product, author }: ReviewProps) => {
  return (
    <section className={styles.header}>
      <div className="wrapper">
        <img src="https://placehold.co/40x40" alt="" />
        <div>
          <h2>{author.name}</h2>
          <p>{author.location}</p>
        </div>
      </div>
      <div className="wrapper">
        <img src="https://placehold.co/640x480" alt={product.title} />
        <div>
          <p>Review</p>
          <h1>{product.title}</h1>
        </div>
        <div>
          <p>{product.rating}/10</p>
          <p>Price on Amazon</p>
          <p>${product.price}.00</p>
          <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer">Buy on Amazon</a>
        </div>
        <div>
          <ul>
            <li><span>Pros </span>{product.pros}</li>
            <li><span>Cons </span>{product.cons}</li>
            <li><span>Buy? </span>{product.shouldBuy}</li>
          </ul>
          <p>{product.description}</p>
        </div>
      </div>
    </section>
  );
};
