
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  TextField,
} from "@mui/material";

import { useDispatch } from "react-redux";

import {
  removeFromCart,
  updateQuantity,
} from "../features/cart/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent className="cart-item">
        <img
          src={item.image}
          alt={item.title}
          className="cart-image"
        />

        <Box sx={{ flex: 1 }}>
          <Typography fontWeight="bold">
            {item.title}
          </Typography>

          <Typography color="primary">
            ${item.price.toFixed(2)}
          </Typography>

          <Typography variant="body2">
            Quantity: {item.quantity}
          </Typography>
        </Box>

        <TextField
          type="number"
          size="small"
          label="Qty"
          value={item.quantity}
          inputProps={{ min: 1 }}
          sx={{ width: 90 }}
          onChange={(e) => {
            const quantity = Number(e.target.value);

            if (quantity >= 1) {
              dispatch(
                updateQuantity({
                  id: item.id,
                  quantity,
                })
              );
            }
          }}
        />

        <Button
          color="error"
          onClick={() => dispatch(removeFromCart(item.id))}
        >
          Remove
        </Button>
      </CardContent>
    </Card>
  );
}

export default CartItem;
