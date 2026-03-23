import { Header } from "./components/header/Header";
import { Review } from "./components/review/Review";
import { product, author } from "./mockdata.ts";
import "./reset.css";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <main>
        <Review product={product} author={author} />
      </main>
    </>
  );
}

export default App;
