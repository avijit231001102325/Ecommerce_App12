
import React from "react";

import { useSelector } from "react-redux";

import {
  Container,
  Typography,
  Paper,
  Button,
  Chip,
} from "@mui/material";

import { Link } from "react-router-dom";

function OrderHistory() {
  const orders = useSelector(
    (state) => state.orders.items
  );

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        My Orders
      </Typography>

      {orders.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center" }}>
          <Typography>No orders placed yet.</Typography>

          <Button
            component={Link}
            to="/"
            variant="contained"
            sx={{ mt: 2 }}
          >
            Shop Now
          </Button>
        </Paper>
      ) : (
        orders.map((order) => (
          <Paper key={order.id} sx={{ p: 3, mb: 2 }}>
            <Typography variant="h6" fontWeight="bold">
              Order ID: {order.id}
            </Typography>

            <Typography color="text.secondary">
              Date: {order.date}
            </Typography>

            <Typography>
              Customer: {order.customer}
            </Typography>

            <Typography>
              Items: {order.products.length}
            </Typography>

            <Typography>
              Total: ${order.total.toFixed(2)}
            </Typography>

            <Chip
              label={order.status}
              color="success"
              sx={{ mt: 1 }}
            />
          </Paper>
        ))
      )}
    </Container>
  );
}

export default OrderHistory;
