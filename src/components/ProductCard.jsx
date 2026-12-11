
import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Rating,
} from "@mui/material";

import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <Card className="product-card">
      <CardMedia
        component="img"
        image={product.image}
        alt={product.title}
        className="product-image"
      />

      <CardContent>
        <Typography
          variant="subtitle1"
          fontWeight="bold"
          className="product-title"
        >
          {product.title}
        </Typography>

        <Typography color="primary" fontWeight="bold">
          ${product.price.toFixed(2)}
        </Typography>

        <Rating
          value={product.rating?.rate || 0}
          precision={0.1}
          readOnly
          size="small"
        />

        <Typography variant="body2" color="text.secondary">
          {product.category}
        </Typography>

        <Button
          fullWidth
          variant="outlined"
          sx={{ mt: 1 }}
          onClick={() => navigate(`/product/${product.id}`)}
        >
          View Details
        </Button>

        <Button
          fullWidth
          variant="contained"
          sx={{ mt: 1 }}
          onClick={() => dispatch(addToCart(product))}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
