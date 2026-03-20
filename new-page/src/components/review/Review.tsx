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
        <h2>{author.name}</h2>
      </div>
      <div className="wrapper">
        <h1>{product.title}</h1>
      </div>
    </section>
  );
};
