
import React, { useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
  Paper,
  TextField,
  Button,
  Alert,
} from "@mui/material";

import { placeOrder } from "../features/orders/orderSlice";
import { clearCart } from "../features/cart/cartSlice";
import { selectCartTotals } from "../features/cart/cartSelectors";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);
  const totals = useSelector(selectCartTotals);

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleCheckout = (e) => {
    e.preventDefault();

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!address.trim() || !phone.trim()) {
      setError("Please fill in all delivery details.");
      return;
    }

    const order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleString(),
      customer: user?.email || "Guest",
      address,
      phone,
      products: items,
      subtotal: totals.subtotal,
      discount: totals.discount,
      tax: totals.tax,
      total: totals.total,
      status: "Confirmed",
    };

    dispatch(placeOrder(order));
    dispatch(clearCart());

    navigate(`/order-confirmation/${order.id}`);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Checkout
        </Typography>

        <Typography sx={{ mb: 2 }}>
          Order Total: ${totals.total.toFixed(2)}
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleCheckout}>
          <TextField
            fullWidth
            label="Delivery Address"
            multiline
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            margin="normal"
          />

          <Button
            fullWidth
            type="submit"
            variant="contained"
            size="large"
            sx={{ mt: 3 }}
          >
            Place Order
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default Checkout;
