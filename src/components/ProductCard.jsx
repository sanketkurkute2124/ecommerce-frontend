import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const ProductCard = ({ product, onAddToCart, onDelete }) => {
  const imageUrl =
    product.ImageUrl || product.imageUrl || "https://via.placeholder.com/150";
  const name = product.Name || product.name || "Product";
  const description = product.Description || product.description || "";
  const price = product.Price || product.price || 0;
  const discount = product.DiscountPercentage || product.discountPercentage || 0;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <Link
        to={`/products/${product.Id || product.id}`}
        className="flex flex-1 flex-col"
      >
        <img
          src={imageUrl}
          alt={name}
          className="mb-3 h-48 w-full rounded-xl object-cover"
        />
        <div className="flex-1">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-pink-600">{discount}% off</p>
          <h3 className="truncate text-lg font-semibold text-slate-900">{name}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-slate-500">{description}</p>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xl font-bold text-slate-900">₹{price}</p>
          <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">Best seller</span>
        </div>
      </Link>

      <div className="mt-4 flex gap-2">
        <Button
          className="flex-1"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onAddToCart(product);
          }}
        >
          🛒 Add to Cart
        </Button>
        {onDelete && (
          <Button
            variant="destructive"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete(product.Id || product.id);
            }}
          >
            Delete
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
