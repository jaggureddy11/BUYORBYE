"use client";

import { useState, useEffect } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  platform: string;
  price: string;
  image: string;
  link: string;
  review: string;
}

export default function FlipkartPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Load products from localStorage
    const storedProducts = localStorage.getItem("products");
    if (storedProducts) {
      const allProducts = JSON.parse(storedProducts);
      setProducts(allProducts.filter((p: Product) => p.platform === "flipkart"));
    }
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-center text-4xl font-bold uppercase tracking-tight text-black">
        Flipkart Products
      </h1>
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.length > 0 ? (
          products.map((product) => (
            <div key={product.id} className="rounded-lg border border-gray-200 p-4 shadow-sm">
              {product.image && (
                <a href={product.image} target="_blank" rel="noopener noreferrer">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="mb-4 h-64 w-full rounded cursor-pointer object-cover hover:opacity-90 transition-opacity"
                  />
                </a>
              )}
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-gray-600 mb-2">{product.description}</p>
              <p className="text-sm text-gray-500 mb-2">Review: {product.review || "No review yet"}</p>
              <p className="text-lg font-bold text-blue-600 mb-4">₹{product.price}</p>
              <a
                href={product.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded bg-blue-500 px-4 py-2 text-center text-white hover:bg-blue-600"
              >
                Buy on Flipkart
              </a>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-600">
            No products added yet. Admin can add products from the admin panel.
          </p>
        )}
      </div>
    </div>
  );
}
