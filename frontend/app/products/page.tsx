'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`).then(res => setProducts(res.data)).catch(console.error);
  }, []);

  const create = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Login first');
    await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
      title, description: '', pricePerUnit: Number(price), stockQty: 10, minOrderQty: 1, images: []
    }, { headers: { Authorization: `Bearer ${token}` } });
    alert('Product created (pending approval)');
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Marketplace</h1>
      <div className="mb-4">
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="border p-2 rounded mr-2" />
        <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} className="border p-2 rounded mr-2" />
        <button onClick={create} className="px-4 py-2 bg-green-600 text-white rounded">Create</button>
      </div>
      <ul>
        {products.map(p => <li key={p.id} className="border p-2 my-2">{p.title} — ${p.pricePerUnit}</li>)}
      </ul>
    </div>
  );
}
