import api from "./axiosInstance";

const API_BASE = "/api/Carts";

export const addToCart = (customerId, productId, quantity) => {
  return api.post(`${API_BASE}/AddToCart`, {
    CustomerId: Number(customerId),
    ProductId: productId,
    Quantity: quantity,
  });
};

export const getCart = (customerId) => api.get(`${API_BASE}/GetCart/${customerId}`);

export const getCartByCustomer = (customerId) =>
  api.get(`${API_BASE}/GetCartByCustomer/${customerId}`);

export const updateCartItem = async (customerId, cartItemId, quantity) => {
  const body = {
    CustomerId: Number(customerId),
    CartItemId: cartItemId,
    Quantity: quantity,
  };

  try {
    const response = await api.put(`${API_BASE}/UpdateCartItem`, body);
    return response.data; // ApiResponse<CartResponseDTO>
  } catch (error) {
    return {
      Success: false,
      Errors: ["Something went wrong while updating cart item."],
    };
  }
};

export const removeCartItem = (customerId, cartItemId) => {
  return api.delete(`${API_BASE}/RemoveCartItem`, {
    data: {
      CustomerId: Number(customerId),
      CartItemId: cartItemId,
    },
  });
};
