// import logo from './logo.svg';
// import './App.css';
// import Navbar from './components/Navbar.js'
// import ProductList from './components/ProductList.js'
// import Footer from './components/Footer.js'

// function App() {
//   const ProductList =[
//     {
//     price: 99999 ,
//     name : "Redmi Note 10S Max",
//     quantity:0
//   }
// ]
//   return  (
    
//     <React.Fragment>
//    <Navbar />
//    <main className='container mt-5'></main>
//     <ProductList product={ProductList} />
    
//     <Footer />
//     </React.Fragment>
   
    
    

//   );
// }

// export default App;

import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar.js';
import ProductList from './components/ProductList.js';
import Footer from './components/Footer.js';
// import Product from './components/Product.js'; // Uncomment if needed

function App() {
  const products = [
    {
      price: 99999,
      name: "Redmi Note 10S Max",
      quantity: 0
    }
  ];

  return (
    <div>
      <Navbar />
      <main className='container mt-5'></main>
      <ProductList product={products} />
      
      <Footer />
    </div>
  );
}

export default App;

