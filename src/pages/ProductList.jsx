import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import ProductCard from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedTopCategory, setSelectedTopCategory] = useState(null);
  const [selectedFilterCategories, setSelectedFilterCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  const navigate = useNavigate();
  const customerId = localStorage.getItem("customerId");
  const customerName = localStorage.getItem("customerName");

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchCartCount();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/api/GetAllProduct");
      setProducts(res.data.Data || []);
    } catch (e) {
      console.error("Product fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/api/Categories/GetAllCategories");
      setCategories(res.data.Data.filter((c) => c.IsActive) || []);
    } catch (e) {
      console.error("Category fetch error:", e);
    }
  };

  const fetchCartCount = async () => {
    if (!customerId) {
      setCartCount(0);
      return;
    }

    try {
      const res = await api.get(`/api/Carts/GetCartByCustomer/${customerId}`);

      if (res.data.Success && res.data.Data?.Items) {
        setCartCount(res.data.Data.Items.length);
      }
    } catch (err) {
      console.error("Cart fetch error", err);
    }
  };

  const handleAddToCart = async (product) => {
    if (!customerId) {
      alert("Please login!");
      navigate("/login");
      return;
    }

    try {
      setCartCount((prev) => prev + 1);
      await api.post("/api/Carts/AddToCart", {
        CustomerId: Number(customerId),
        ProductId: product.Id,
        Quantity: 1,
      });

      fetchCartCount();
    } catch (e) {
      console.error("Add to cart error", e);
      alert("Could not add product to cart. Please try again.");
    }
  };

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) {
      return;
    }

    localStorage.removeItem("customerId");
    localStorage.removeItem("customerName");
    localStorage.removeItem("token");
    localStorage.removeItem("selectedAddressId");
    localStorage.removeItem("selectedAddress");
    localStorage.removeItem("selectedPaymentMethod");

    setCartCount(0);
    navigate("/login");
  };

  const toggleFilterCategory = (catId) => {
    setSelectedFilterCategories((prev) =>
      prev.includes(catId)
        ? prev.filter((id) => id !== catId)
        : [...prev, catId]
    );
  };

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.Name.toLowerCase().includes(search.toLowerCase());
    const matchTopCategory =
      selectedTopCategory === null || p.CategoryId === selectedTopCategory;
    const matchSideFilter =
      selectedFilterCategories.length === 0 ||
      selectedFilterCategories.includes(p.CategoryId);

    return matchSearch && matchTopCategory && matchSideFilter;
  });

  if (loading) {
    return <div className="mt-10 text-center text-lg font-medium text-slate-700">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-4 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Welcome back</p>
            <h1 className="text-2xl font-bold text-slate-900">Hello, {customerName ?? "User"} 👋</h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="destructive" onClick={handleLogout}>
              🚪 Logout
            </Button>

            <Button variant="outline" onClick={() => navigate("/cart")}>
              🛒 Cart ({cartCount})
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-4 flex justify-center">
            <Input
              type="text"
              placeholder="🔍 Search products..."
              className="max-w-xl"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="hide-scrollbar mb-4 flex gap-3 overflow-x-auto pb-2">
            <Button
              variant={selectedTopCategory === null ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setSelectedTopCategory(null)}
            >
              All
            </Button>

            {categories.map((cat) => (
              <Button
                key={cat.Id}
                variant={selectedTopCategory === cat.Id ? "default" : "outline"}
                className="rounded-full"
                onClick={() => setSelectedTopCategory(cat.Id)}
              >
                {cat.Name}
              </Button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="text-lg">Filter by Category</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((cat) => (
                  <label key={cat.Id} className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      checked={selectedFilterCategories.includes(cat.Id)}
                      onChange={() => toggleFilterCategory(cat.Id)}
                    />
                    <span className="text-sm font-medium text-slate-700">{cat.Name}</span>
                  </label>
                ))}
              </CardContent>
            </Card>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.Id} product={product} onAddToCart={handleAddToCart} />
              ))}

              {filteredProducts.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
                  No products found 😢
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
