import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

const ProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const customerId = localStorage.getItem("customerId");
  const customerName = localStorage.getItem("customerName") || "Customer";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/api/GetProductById/${productId}`);
        if (res.data.Data) {
          setProduct(res.data.Data);
        }
      } catch (error) {
        console.error("Product load error:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchFeedback = async () => {
      try {
        const res = await api.get("/api/Feedback/GetAllFeedback");
        if (res.data.Success) {
          setFeedback(res.data.Data || []);
        }
      } catch (error) {
        console.error("Feedback load error:", error);
      }
    };

    fetchProduct();
    fetchFeedback();
  }, [productId]);

  const handleAddToCart = async () => {
    if (!customerId) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      const body = {
        CustomerId: Number(customerId),
        ProductId: Number(productId),
        Quantity: quantity,
      };

      const res = await api.post("/api/Carts/AddToCart", body);

      if (res.data.Success) {
        alert("Added to cart!");
      }
    } catch (error) {
      console.error("Add to cart error:", error);
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();

    if (!customerId) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    try {
      const body = {
        CustomerId: Number(customerId),
        ProductId: Number(productId),
        Rating: rating,
        Comment: comment,
      };

      const res = await api.post("/api/Feedback/AddFeedback", body);

      if (res.data.Success) {
        alert("Review submitted!");
        setRating(0);
        setComment("");

        const feedbackRes = await api.get("/api/Feedback/GetAllFeedback");
        if (feedbackRes.data.Success) {
          setFeedback(feedbackRes.data.Data || []);
        }
      } else {
        alert(res.data.Errors[0]);
      }
    } catch (error) {
      console.error("Review error:", error);
    }
  };

  if (loading || product == null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-lg font-medium text-slate-600">
        Loading product...
      </div>
    );
  }

  const productReviews = feedback.filter(
    (fb) => fb.ProductId === Number(productId)
  );

  const avgRating =
    productReviews.length > 0
      ? (
          productReviews.reduce((sum, review) => sum + review.Rating, 0) /
          productReviews.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => navigate("/products")}>
            ← Back to products
          </Button>
          <div className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
            Fresh pick · curated for you
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <Card className="overflow-hidden border-slate-200">
            <CardContent className="p-0">
              <div className="p-5">
                <img
                  src={product.ImageUrl || "https://via.placeholder.com/600"}
                  alt={product.Name}
                  className="h-[480px] w-full rounded-2xl object-cover"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader className="border-b border-slate-100">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.24em] text-pink-600">
                    New arrival
                  </p>
                  <CardTitle className="text-3xl font-bold text-slate-900">
                    {product.Name}
                  </CardTitle>
                </div>
                <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                  {avgRating} ★
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-5 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Price</p>
                  <p className="text-4xl font-bold text-slate-900">₹{product.Price}</p>
                </div>
                <div className="rounded-xl bg-pink-50 px-3 py-2 text-right">
                  <p className="text-xs font-semibold uppercase tracking-wide text-pink-700">Cashback</p>
                  <p className="text-lg font-bold text-pink-700">₹{Math.round(product.Price * 0.1)}</p>
                </div>
              </div>

              <p className="text-base text-slate-600">{product.Description}</p>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Delivery</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">Free shipping · 2-4 days</p>
                </div>
                <div className="rounded-xl bg-slate-100 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Seller</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">Trending Style Store</p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">Select options</p>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                    In stock
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="space-y-1 text-sm font-medium text-slate-700">
                    Size
                    <select className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200">
                      <option>Small</option>
                      <option>Medium</option>
                      <option>Large</option>
                    </select>
                  </label>

                  <label className="space-y-1 text-sm font-medium text-slate-700">
                    Color
                    <select className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200">
                      <option>Rose Pink</option>
                      <option>Black</option>
                      <option>Navy</option>
                    </select>
                  </label>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">Quantity</p>
                  <p className="text-xs text-slate-500">Adjust item count</p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  >
                    −
                  </Button>
                  <div className="rounded-xl bg-slate-100 px-4 py-2 text-base font-bold text-slate-900">
                    {quantity}
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setQuantity((value) => value + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button className="flex-1" onClick={handleAddToCart}>
                  Add to cart · ₹{product.Price * quantity}
                </Button>
                <Button variant="outline" className="flex-1" onClick={() => navigate("/cart")}>
                  View cart
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-xl">Customer reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {productReviews.length === 0 ? (
                <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-500">
                  No reviews yet for this product.
                </p>
              ) : (
                productReviews.map((review) => (
                  <div key={review.Id} className="rounded-xl border border-slate-200 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <p className="font-semibold text-slate-900">
                        {review.CustomerName || customerName}
                      </p>
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-700">
                        ⭐ {review.Rating}/5
                      </span>
                    </div>
                    <p className="text-sm text-slate-600">{review.Comment}</p>
                    <p className="mt-2 text-xs text-slate-400">
                      {new Date(review.CreatedAt).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-xl">Write a review</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={submitReview} className="space-y-3">
                <label className="block text-sm font-medium text-slate-700">
                  Rating
                  <select
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    required
                  >
                    <option value="">Select rating</option>
                    <option value="1">⭐ 1</option>
                    <option value="2">⭐ 2</option>
                    <option value="3">⭐ 3</option>
                    <option value="4">⭐ 4</option>
                    <option value="5">⭐ 5</option>
                  </select>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Comment
                  <textarea
                    className="mt-1 min-h-28 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-200"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts about the product..."
                    required
                  />
                </label>

                <Button type="submit" className="w-full">
                  Submit review
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
