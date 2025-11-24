"use client";

import { useState } from "react";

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

interface ProductFormData {
  name: string;
  description: string;
  platform: string;
  price: string;
  link: string;
  review: string;
  imageFile: File | null;
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [productForms, setProductForms] = useState<ProductFormData[]>([
    {
      name: "",
      description: "",
      platform: "amazon",
      price: "",
      link: "",
      review: "",
      imageFile: null,
    },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newProducts: Product[] = [];

    for (const formData of productForms) {
      let imageDataUrl = "";
      if (formData.imageFile) {
        imageDataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target!.result as string);
          reader.readAsDataURL(formData.imageFile!);
        });
      }

      const newProduct: Product = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: formData.name || "",
        description: formData.description || "",
        platform: formData.platform || "amazon",
        price: formData.price || "",
        link: formData.link || "",
        review: formData.review || "",
        image: imageDataUrl,
      };

      newProducts.push(newProduct);
    }

    const updatedProducts = [...products, ...newProducts];
    setProducts(updatedProducts);

    // Store in localStorage for persistence
    localStorage.setItem("products", JSON.stringify(updatedProducts));

    // Reset forms
    setProductForms([
      {
        name: "",
        description: "",
        platform: "amazon",
        price: "",
        link: "",
        review: "",
        imageFile: null,
      },
    ]);
  };

  const handleFormChange = (index: number, e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const updatedForms = [...productForms];
    updatedForms[index] = {
      ...updatedForms[index],
      [e.target.name]: e.target.value,
    } as ProductFormData;
    setProductForms(updatedForms);
  };

  const handleImageChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedForms = [...productForms];
    updatedForms[index].imageFile = e.target.files?.[0] || null;
    setProductForms(updatedForms);
  };

  const addAnotherProduct = () => {
    setProductForms([
      ...productForms,
      {
        name: "",
        description: "",
        platform: "amazon",
        price: "",
        link: "",
        review: "",
        imageFile: null,
      },
    ]);
  };

  const removeProduct = (index: number) => {
    if (productForms.length > 1) {
      setProductForms(productForms.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-center text-4xl font-bold uppercase tracking-tight text-black">
        Admin Panel - Add Products
      </h1>

      <form onSubmit={handleSubmit}>
        {productForms.map((formData, index) => (
          <div key={index} className="mb-12 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Product {index + 1}</h3>
              {productForms.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeProduct(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label htmlFor={`name-${index}`} className="block text-sm font-medium text-gray-700">
                  Product Name
                </label>
                <input
                  type="text"
                  id={`name-${index}`}
                  name="name"
                  value={formData.name}
                  onChange={(e) => handleFormChange(index, e)}
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor={`platform-${index}`} className="block text-sm font-medium text-gray-700">
                  Platform
                </label>
                <select
                  id={`platform-${index}`}
                  name="platform"
                  value={formData.platform}
                  onChange={(e) => handleFormChange(index, e)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="amazon">Amazon</option>
                  <option value="flipkart">Flipkart</option>
                  <option value="myntra">Myntra</option>
                  <option value="ajio">Ajio</option>
                </select>
              </div>

              <div>
                <label htmlFor={`price-${index}`} className="block text-sm font-medium text-gray-700">
                  Price (INR)
                </label>
                <input
                  type="text"
                  id={`price-${index}`}
                  name="price"
                  value={formData.price}
                  onChange={(e) => handleFormChange(index, e)}
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label htmlFor={`image-${index}`} className="block text-sm font-medium text-gray-700">
                  Product Image
                </label>
                <input
                  type="file"
                  id={`image-${index}`}
                  name="image"
                  accept="image/*"
                  onChange={(e) => handleImageChange(index, e)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                {formData.imageFile && <p className="mt-1 text-sm text-gray-500">Selected: {formData.imageFile.name}</p>}
              </div>

              <div>
                <label htmlFor={`link-${index}`} className="block text-sm font-medium text-gray-700">
                  Product Link
                </label>
                <input
                  type="url"
                  id={`link-${index}`}
                  name="link"
                  value={formData.link}
                  onChange={(e) => handleFormChange(index, e)}
                  required
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor={`description-${index}`} className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  id={`description-${index}`}
                  name="description"
                  value={formData.description}
                  onChange={(e) => handleFormChange(index, e)}
                  rows={3}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor={`review-${index}`} className="block text-sm font-medium text-gray-700">
                  Review
                </label>
                <textarea
                  id={`review-${index}`}
                  name="review"
                  value={formData.review}
                  onChange={(e) => handleFormChange(index, e)}
                  rows={3}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        ))}

        <div className="flex gap-4 mb-12">
          <button
            type="button"
            onClick={addAnotherProduct}
            className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Add Another Product
          </button>
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Add Products
          </button>
        </div>
      </form>

      <h2 className="mb-4 text-2xl font-bold">Current Products ({products.length})</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
            {product.image && (
              <a href={product.image} target="_blank" rel="noopener noreferrer">
                <img
                  src={product.image}
                  alt={product.name}
                  className="mb-4 h-48 w-full rounded object-cover cursor-pointer hover:opacity-90 transition-opacity"
                />
              </a>
            )}
            <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
            <p className="text-sm text-gray-600 mb-2">{product.description}</p>
            <p className="text-sm text-gray-500 mb-2">Review: {product.review || "No review yet"}</p>
            <p className="text-lg font-bold text-green-600 mb-4">₹{product.price}</p>
            <p className="text-xs text-gray-500 capitalize mb-2">{product.platform}</p>
            <a
              href={product.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded bg-blue-500 px-4 py-2 text-center text-white hover:bg-blue-600 transition-colors"
            >
              View Product
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
