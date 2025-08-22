import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/categories")
      .then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products?page=${page}&search=${search}&categoryId=${categoryId}`)
      .then(res => {
        setProducts(res.data.products);
        setPages(res.data.pages);
      });
  }, [page, search, categoryId]);

  return (
    <div className="container">
      <h1>Shop</h1>
      <div className="filters">
        <input 
          placeholder="Search products..." 
          value={search} 
          onChange={e => { setPage(1); setSearch(e.target.value); }} 
        />
        <select value={categoryId} onChange={e => { setPage(1); setCategoryId(e.target.value); }}>
          <option value="">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>
      <div className="product-grid">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      <Pagination page={page} pages={pages} setPage={setPage} />
    </div>
  );
}
