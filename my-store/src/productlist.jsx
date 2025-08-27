import react ,{ useState,useEffect} from 'react';

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
    .then(res =>res.json())
    .then(data=>setProducts);

  }, []);

  return (
    <div style={{display: "grid",gridTemplateColumns:"1fr 1fr 1fr",gap: "20px"}}>
        {products.map(p=>(
            <div key={p.id} style={{border: "1px solid #ccc",padding: "10px"}}>
                <img src={p.image} alt={p.title} width="100%" />
                <h3>{p.title}</h3>
                <p>Price: ${p.price}</p>
            </div>
        ))}



    </div>
  
  );
}

export default ProductList