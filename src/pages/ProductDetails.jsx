
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import {
  Container,
  Typography,
  Button,
  Rating,
  Box,
  Alert,
} from "@mui/material";

import { selectProductById } from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  if (!product) {
    return (
      <Container sx={{ py: 5 }}>
        <Alert severity="warning">
          Product not found. Please return to the home page.
        </Alert>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 5 }}>
      <Box className="details-container">
        <img
          src={product.image}
          alt={product.title}
          className="details-image"
        />

        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" fontWeight="bold">
            {product.title}
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 2 }}>
            Category: {product.category}
          </Typography>

          <Rating
            value={product.rating?.rate || 0}
            precision={0.1}
            readOnly
          />

          <Typography variant="h5" color="primary" sx={{ my: 2 }}>
            ${product.price.toFixed(2)}
          </Typography>

          <Typography paragraph>
            {product.description}
          </Typography>

          <Button
            variant="contained"
            onClick={() => {
              dispatch(addToCart(product));
              navigate("/cart");
            }}
          >
            Add to Cart
          </Button>

          <Button
            sx={{ ml: 2 }}
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default ProductDetails;
