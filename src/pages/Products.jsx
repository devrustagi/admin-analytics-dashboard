import { useState } from "react";
import { useDashboardData } from "../context/useDashboardData";
import {
  Plus,
  Search,
  Package,
  DollarSign,
  AlertTriangle,
  Boxes,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

function Products() {
  const { products, setProducts } = useDashboardData();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [productStatusFilter, setProductStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Electronics",
    price: "",
    stock: "",
    status: "Active",
  });

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const lowStock = products.filter(
    (product) =>
      Number(product.stock) > 0 && Number(product.stock) <= 10
  ).length;

  const outOfStock = products.filter(
    (product) => Number(product.stock) === 0
  ).length;

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      product.category === categoryFilter;

    const stock = Number(product.stock || 0);

    const matchesStock =
      stockFilter === "All" ||
      (stockFilter === "In Stock" && stock > 10) ||
      (stockFilter === "Low Stock" && stock > 0 && stock <= 10) ||
      (stockFilter === "Out of Stock" && stock === 0);

    const matchesProductStatus =
      productStatusFilter === "All" ||
      (product.status || "Active") === productStatusFilter;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStock &&
      matchesProductStatus
    );
  });

  const openAddModal = () => {
    setEditingProduct(null);

    setFormData({
      name: "",
      category: "Electronics",
      price: "",
      stock: "",
      status: "Active",
    });

    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
      status: product.status || "Active",
    });

    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      ...formData,
      id: editingProduct ? editingProduct.id : Date.now(),
      price: Number(formData.price),
      stock: Number(formData.stock),
      status: formData.status,
    };

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === editingProduct.id ? newProduct : product
        )
      );
    } else {
      setProducts((prev) => [...prev, newProduct]);
    }

    setShowModal(false);
  };

  const deleteProduct = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmed) {
      setProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );
    }
  };

  const getStockLabel = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 10) return "Low Stock";
    return "In Stock";
  };

  const getStockStyle = (stock) => {
    if (stock === 0) {
      return "border-rose-400/15 bg-rose-500/[0.08] text-rose-300";
    }
    if (stock <= 10) {
      return "border-amber-400/15 bg-amber-500/[0.08] text-amber-300";
    }
    return "border-emerald-400/15 bg-emerald-500/[0.08] text-emerald-300";
  };

  const getProductStatusStyle = (status) => {
    return status === "Inactive"
      ? "border-slate-600/60 bg-slate-700/30 text-slate-300"
      : "border-emerald-400/15 bg-emerald-500/[0.08] text-emerald-300";
  };

  return (
    <div className="min-w-0 space-y-6 text-white sm:space-y-8">
      <header className="relative isolate flex flex-col justify-between gap-5 overflow-hidden rounded-3xl border border-slate-800/80 bg-linear-to-br from-slate-900 via-slate-900 to-blue-950/50 p-5 shadow-xl shadow-black/10 sm:flex-row sm:items-center sm:p-7 lg:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-24 -z-10 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl"
        />
        <div className="relative">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/15 bg-blue-500/8 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200">
            <Package size={14} />
            Inventory
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Product Management
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
            Manage your products, inventory and pricing.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="dashboard-primary-button relative w-full sm:w-auto"
        >
          <Plus size={18} />
          Add Product
        </button>
      </header>

      {/* Statistics */}
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ProductStatCard
          title="Total Products"
          value={totalProducts}
          icon={Package}
          color="blue"
          description="Products listed"
        />
        <ProductStatCard
          title="Total Stock"
          value={totalStock}
          icon={Boxes}
          color="purple"
          description="Units available"
        />
        <ProductStatCard
          title="Low Stock"
          value={lowStock}
          icon={AlertTriangle}
          color="amber"
          description="Products need restocking"
        />
        <ProductStatCard
          title="Out of Stock"
          value={outOfStock}
          icon={DollarSign}
          color="rose"
          description="Unavailable products"
        />
      </div>

      {/* Search and Filters */}
      <div className="dashboard-surface grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 md:p-5 xl:grid-cols-4">
        <div className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-950/60 px-3.5 py-3 transition-all focus-within:border-blue-500/70 focus-within:ring-4 focus-within:ring-blue-500/10 sm:col-span-2 xl:col-span-1">
          <Search size={18} className="shrink-0 text-slate-500" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search products by name"
            className="w-full min-w-0 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter products by category"
          className="dashboard-field w-full cursor-pointer px-3.5 py-3"
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          aria-label="Filter products by stock status"
          className="dashboard-field w-full cursor-pointer px-3.5 py-3"
        >
          <option value="All">All Stock</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>

        <select
          value={productStatusFilter}
          onChange={(e) => setProductStatusFilter(e.target.value)}
          aria-label="Filter products by product status"
          className="dashboard-field w-full cursor-pointer px-3.5 py-3"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Products Table */}
      <div className="dashboard-surface overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-800/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 lg:px-6">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-100">
              All Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredProducts.length} of {totalProducts} products
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-slate-700/70 bg-slate-800/50 px-3 py-1.5 text-xs font-medium text-slate-300">
            Inventory
          </span>
        </div>

        <div className="overflow-x-auto overscroll-x-contain">
          <table className="w-full min-w-220 text-left">
            <thead className="bg-slate-950/45 text-[10px] uppercase tracking-[0.14em] text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Product</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Category</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Price</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Stock</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Product Status</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Stock Status</th>
                <th className="px-5 py-3.5 font-semibold sm:px-6">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-800">
              {filteredProducts.map((product) => {
                const stock = Number(product.stock || 0);
                const productStatus = product.status || "Active";

                return (
                  <tr
                    key={product.id}
                    className="transition-colors hover:bg-slate-800/30"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/10 bg-blue-500/8 text-blue-300">
                          <Package size={18} />
                        </div>
                        <span className="font-medium text-slate-100">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-400 sm:px-6">
                      {product.category}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 font-medium tabular-nums text-slate-200 sm:px-6">
                      ${Number(product.price).toLocaleString("en-US")}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm tabular-nums text-slate-300 sm:px-6">
                      {stock} <span className="text-slate-500">units</span>
                    </td>

                    <td className="px-5 py-4 sm:px-6">
                      <span
                        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${getProductStatusStyle(productStatus)}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                        {productStatus}
                      </span>
                    </td>

                    <td className="px-5 py-4 sm:px-6">
                      <span
                        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium ${getStockStyle(stock)}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                        {getStockLabel(stock)}
                      </span>
                    </td>

                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          title="Edit product"
                          aria-label={`Edit ${product.name}`}
                          className="dashboard-icon-button text-blue-300 hover:text-blue-200"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          onClick={() => deleteProduct(product.id)}
                          title="Delete product"
                          aria-label={`Delete ${product.name}`}
                          className="dashboard-icon-button text-rose-300 hover:border-rose-400/15 hover:bg-rose-500/8 hover:text-rose-200"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-6 py-14 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/70 bg-slate-800/60 text-slate-400">
                      <Package size={22} />
                    </div>
                    <p className="font-medium text-slate-200">
                      No products found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-form-title"
            className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 p-5 shadow-2xl shadow-black/50 sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
              <div>
                <h2 id="product-form-title" className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Enter your product information below.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close product form"
                className="dashboard-icon-button shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="product-name" className="mb-2 block text-sm font-medium text-slate-300">
                  Product Name
                </label>
                <input
                  id="product-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter product name"
                  className="dashboard-field w-full px-3.5 py-3"
                />
              </div>

              <div>
                <label htmlFor="product-category" className="mb-2 block text-sm font-medium text-slate-300">
                  Category
                </label>
                <select
                  id="product-category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="dashboard-field w-full cursor-pointer px-3.5 py-3"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="product-price" className="mb-2 block text-sm font-medium text-slate-300">
                    Price ($)
                  </label>
                  <input
                    id="product-price"
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    placeholder="2500"
                    className="dashboard-field w-full px-3.5 py-3"
                  />
                </div>

                <div>
                  <label htmlFor="product-stock" className="mb-2 block text-sm font-medium text-slate-300">
                    Stock
                  </label>
                  <input
                    id="product-stock"
                    type="number"
                    min="0"
                    step="1"
                    required
                    value={formData.stock}
                    onChange={(e) =>
                      setFormData({ ...formData, stock: e.target.value })
                    }
                    placeholder="50"
                    className="dashboard-field w-full px-3.5 py-3"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="product-status" className="mb-2 block text-sm font-medium text-slate-300">
                  Product Status
                </label>
                <select
                  id="product-status"
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                  className="dashboard-field w-full cursor-pointer px-3.5 py-3"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-slate-800/80 pt-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-xl border border-slate-700/80 px-4 py-3 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:bg-slate-800/70"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="dashboard-primary-button flex-1"
                >
                  {editingProduct ? "Save Changes" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductStatCard({ title, value, icon: Icon, color, description }) {
  const colors = {
    blue: "border-blue-400/10 bg-blue-500/[0.08] text-blue-300",
    purple: "border-violet-400/10 bg-violet-500/[0.08] text-violet-300",
    amber: "border-amber-400/10 bg-amber-500/[0.08] text-amber-300",
    rose: "border-rose-400/10 bg-rose-500/[0.08] text-rose-300",
  };

  return (
    <div className="dashboard-surface dashboard-surface-interactive min-w-0 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        <div className={`shrink-0 rounded-xl border p-2.5 ${colors[color]}`}>
          <Icon size={19} strokeWidth={1.9} />
        </div>
      </div>
      <p className="mt-5 text-2xl font-semibold tracking-tight tabular-nums text-slate-100">
        {value}
      </p>
      <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

export default Products;
