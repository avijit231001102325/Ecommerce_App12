
import React from "react";

import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

import {
  Container,
  Paper,
  Typography,
  Button,
  Alert,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";

function OrderConfirmation() {
  const { id } = useParams();

  const order = useSelector((state) =>
    state.orders.items.find((item) => item.id === id)
  );

  if (!order) {
    return (
      <Container sx={{ py: 5 }}>
        <Alert severity="warning">
          Order details not found.
        </Alert>
        <Button component={Link} to="/">
          Back to Home
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <Paper sx={{ p: 4, textAlign: "center" }}>
        <CheckCircleIcon
          color="success"
          sx={{ fontSize: 70 }}
        />

        <Typography variant="h4" fontWeight="bold" sx={{ mt: 2 }}>
          Order Confirmed!
        </Typography>

        <Typography sx={{ mt: 2 }}>
          Thank you for shopping with ShopEasy.
        </Typography>

        <Alert severity="success" sx={{ my: 3 }}>
          Your order has been placed successfully.
        </Alert>

        <Typography>
          Order ID: <strong>{order.id}</strong>
        </Typography>

        <Typography>
          Total Amount: ${order.total.toFixed(2)}
        </Typography>

        <Typography>
          Status: {order.status}
        </Typography>

        <Button
          component={Link}
          to="/orders"
          variant="contained"
          sx={{ mt: 3 }}
        >
          View Order History
        </Button>
      </Paper>
    </Container>
  );
}

export default OrderConfirmation;
