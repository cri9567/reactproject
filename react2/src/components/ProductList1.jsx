import { useState } from "react";

const ProductList = () => {
    const products = [
        { id: 1, name: '노트북', price: 1200000 },
        { id: 2, name: '마우스', price: 30000 },
        { id: 3, name: '키보드', price: 80000 }
    ];

    const [selected, setSelected] = useState('');

  function handleSelect(name) {
    setSelected(name);
  }

  return (
    <div>
      <h2>상품 목록</h2>

      {products.map((p) => (
        <div key={p.id}>
          <button onClick={() => handleSelect(p.name)}>
            {p.name} ({p.price.toLocaleString()}원)
          </button>
        </div>
      ))}

      <hr />

      {selected ? (
        <h3>선택한 상품: {selected}</h3>
      ) : (
        <p>상품을 선택하세요.</p>
      )}
    </div>
  );


}

export default ProductList;