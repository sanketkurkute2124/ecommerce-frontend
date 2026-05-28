import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import "bootstrap/dist/css/bootstrap.min.css";
import CheckoutSteps from "../components/CheckoutSteps";

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const customerId = localStorage.getItem("customerId");

  // Fetch cart
  const fetchCart = async () => {
    if (!customerId) {
      setLoading(false);
      return;
    }

    try {
      const response = await api.get(`/api/Carts/GetCart/${customerId}`);

      if (response.data.Success) {
        setCart(response.data.Data);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update item quantity
  const handleUpdateQuantity = async (cartItemId, newQty) => {
    if (newQty < 1) return;

    try {
      const response = await api.put(`/api/Carts/UpdateCartItem`, {
        CustomerId: Number(customerId),
        CartItemId: cartItemId,
        Quantity: newQty,
      });

      if (response.data.Success) {
        setCart(response.data.Data);
      } else {
        alert("Failed to update quantity.");
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
      alert("Error updating quantity!");
    }
  };

  // REMOVE ITEM — No popup
  const handleRemoveItem = async (cartItemId) => {
    try {
      const response = await api.delete(`/api/Carts/RemoveCartItem`, {
        data: {
          CustomerId: Number(customerId),
          CartItemId: cartItemId,
        },
      });

      if (response.data.Success) {
        setCart(response.data.Data); // update cart instantly
      } else {
        alert("Failed to remove item!");
      }
    } catch (error) {
      console.error("Error removing item:", error);
      alert("Error removing item!");
    }
  };

  // Loading state
  if (loading) {
    return <div className="text-center mt-5 fs-4">Loading cart...</div>;
  }

  if (!customerId) {
    return <div className="text-center mt-5 fs-4">Please login first.</div>;
  }

  // Empty cart state
  if (!cart || cart.CartItems.length === 0) {
    return <div className="text-center mt-5 fs-4">Your cart is empty.</div>;
  }

  return (
    <div className="container py-4">
      <CheckoutSteps currentStep="cart" />
      <h2 className="mb-4 text-primary fw-bold">🛒 Your Cart</h2>

      <div className="row">
        {/* LEFT SIDE — Cart Items */}
        <div className="col-md-8">
          {cart.CartItems.map((item) => (
            <div key={item.Id} className="card p-3 mb-3 shadow-sm border-0">
              <h5>{item.ProductName}</h5>
              <p>Price: ₹{item.UnitPrice}</p>

              <div className="d-flex align-items-center mb-2">
                <button
                  className="btn btn-outline-secondary btn-sm rounded-circle"
                  onClick={() =>
                    handleUpdateQuantity(item.Id, item.Quantity - 1)
                  }
                >
                  -
                </button>

                <input
                  type="number"
                  className="form-control mx-2 text-center"
                  style={{ width: "60px" }}
                  value={item.Quantity}
                  onChange={(e) =>
                    handleUpdateQuantity(
                      item.Id,
                      parseInt(e.target.value) || 1
                    )
                  }
                />

                <button
                  className="btn btn-outline-secondary btn-sm rounded-circle"
                  onClick={() =>
                    handleUpdateQuantity(item.Id, item.Quantity + 1)
                  }
                >
                  +
                </button>
              </div>

              <p>
                Total: <strong>₹{item.TotalPrice.toFixed(2)}</strong>
              </p>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleRemoveItem(item.Id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE — Summary */}
        <div className="col-md-4">
          <div className="card p-3 shadow-sm border-0">
            <h4>Price Details</h4>
            <hr />
            <p>Base Price: ₹{cart.TotalBasePrice.toFixed(2)}</p>
            <p>Discount: ₹{cart.TotalDiscount.toFixed(2)}</p>
            <h5>Total Amount: ₹{cart.TotalAmount.toFixed(2)}</h5>

            <button
              className="btn btn-primary btn-lg w-100 mt-3"
              onClick={() => navigate("/address")}
            >
              Checkout
            </button>

            <button
              className="btn btn-outline-primary w-100 mt-3 fw-bold"
              onClick={() => navigate("/products")}
            >
              ← Buy More Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
