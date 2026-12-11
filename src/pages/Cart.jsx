
import React from "react";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
  Button,
  Paper,
  Divider,
  Box,
} from "@mui/material";

import CartItem from "../components/CartItem";

import { selectCartTotals } from "../features/cart/cartSelectors";

function Cart() {
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const totals = useSelector(selectCartTotals);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Shopping Cart
      </Typography>

      {items.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h6">
            Your cart is empty.
          </Typography>

          <Button
            variant="contained"
            sx={{ mt: 2 }}
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </Button>
        </Paper>
      ) : (
        <>
          <Box>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </Box>

          <Paper sx={{ p: 3, mt: 3 }}>
            <Typography variant="h5" fontWeight="bold">
              Price Summary
            </Typography>

            <Box className="price-row">
              <span>Subtotal</span>
              <span>${totals.subtotal.toFixed(2)}</span>
            </Box>

            <Box className="price-row">
              <span>Discount (10% on orders of $1000 or more)</span>
              <span>-${totals.discount.toFixed(2)}</span>
            </Box>

            <Box className="price-row">
              <span>Tax (5%)</span>
              <span>${totals.tax.toFixed(2)}</span>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box className="price-row">
              <Typography variant="h6" fontWeight="bold">
                Final Total
              </Typography>

              <Typography
                variant="h6"
                color="primary"
                fontWeight="bold"
              >
                ${totals.total.toFixed(2)}
              </Typography>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              sx={{ mt: 3 }}
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </>
      )}
    </Container>
  );
}

export default Cart;
