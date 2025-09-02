import React from 'react';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      name: 'Кошка',
      price: 2500,
      image: 'https://th.bing.com/th/id/R.7ad4e78f24eb74fd6a4ddfe141357107?rik=lnWtT1XTyG8W%2bw&riu=http%3a%2f%2fanimalib.ru%2fwp-content%2fuploads%2f2017%2f11%2fcat-2946028_1920-e1511253997588-1024x683.jpg&ehk=YkBFMOTs%2brrTTC%2bKDb%2fWK2KFPygm89QSNgWdjYGKHd8%3d&risl=&pid=ImgRaw&r=0',
    },
    {
      id: 2,
      name: 'Собака',
      price: 3000,
      image: 'https://th.bing.com/th/id/R.7039f9c17d6c047f354a35e1ae6056b3?rik=3ou0ee21aaRh5Q&pid=ImgRaw&r=0',
    },
    {
      id: 3,
      name: 'Хомяк',
      price: 400,
      image: 'https://tse2.mm.bing.net/th/id/OIP.Hu0iX8RZpD0738X4Mod96wHaFj?rs=1&pid=ImgDetMain&o=7&rm=3', 
    },
  ];

  return (
    <div className="app">
      <h1>Зоомагазин</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;