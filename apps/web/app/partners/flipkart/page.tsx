export default function FlipkartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-center text-4xl font-bold uppercase tracking-tight text-black">
        Flipkart Products
      </h1>
      <p className="text-center text-lg text-gray-600">
        Admin can add products here for Flipkart.
      </p>
      {/* Placeholder for product list */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Example product cards */}
        <div className="rounded-lg border border-gray-200 p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Sample Product 1</h2>
          <p className="text-gray-600">Description here.</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-4 shadow-sm">
          <h2 className="text-xl font-semibold">Sample Product 2</h2>
          <p className="text-gray-600">Description here.</p>
        </div>
      </div>
    </div>
  );
}
