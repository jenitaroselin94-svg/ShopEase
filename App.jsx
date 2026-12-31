import Layout from "./components/Layout";
import ProductCard from "./components/ProductCard";
import "./App.css";

const App = () => {

  const products = [
    { id: 1, name: "Face Wash", price: 199, image: "https://tse1.mm.bing.net/th/id/OIP.Gg8qXRTGiU1Dcva8EfyEwQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 2, name: "Moisturizer", price: 299, image: "https://tse3.mm.bing.net/th/id/OIP.713UgQOPy7Kp7Oe9zCuXyAHaGv?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 3, name: "Sunscreen", price: 349, image: "https://media6.ppl-media.com/tr:h-750,w-750,c-at_max,dpr-2/static/img/product/374047/the-derma-co-1-percentage-hyaluronic-long-lasting-sunscreen-with-hyaluronic-acid-and-vitamin-e-for-broad-spectrum-protection-50-g_1_display_1707908588_c2de13db.jpg" },
    { id: 4, name: "Shampoo", price: 249, image: "https://i5.walmartimages.com/seo/L-Oreal-Elvive-Color-Vibrancy-Protecting-Shampoo-for-Color-Treated-Hair-28-fl-oz_bf08cde8-98f1-4452-b310-b178f8c2bf7b.02abdcebeb3c1294face39bdfdfeca60.jpeg" },
    { id: 5, name: "Lipstick", price: 199, image: "https://img.freepik.com/premium-photo/beautiful-lipstick-background_874813-9110.jpg" },
    { id: 6, name: "Body Lotion", price: 279, image: "https://assets.woolworths.com.au/images/2010/343469_7.jpg?impolicy=wowb2bgpkhx" }
  ];

  return (
    <Layout>
      <h1 className="heading">Our Products</h1>

      <div className="product-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </Layout>
  );
};

export default App;