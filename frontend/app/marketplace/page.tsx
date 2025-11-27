'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Marketplace() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/products`).then(res => setProducts(res.data)).catch(console.error);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Marketplace</h1>
      <ul>
        {products.map(p => <li key={p.id} className="border p-2 my-2">{p.title} — ${p.pricePerUnit}</li>)}
      </ul>
    </div>
  );
}
