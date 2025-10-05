import React, { useState } from "react";
import { menuData } from "./menuData"; 
import { Box, Typography, Button, Card, CardContent } from "@mui/material";

export default function OrderSystem() {
  const [cart, setCart] = useState([]);

  // Adding item to cart
  const addToCart = (item) => {
    const existing = cart.find((cartItem) => cartItem.name === item.name);
    if (existing) {
      setCart(
        cart.map((cartItem) =>
          cartItem.name === item.name
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // Removing item from cart
  const removeFromCart = (name) => {
    setCart(cart.filter((item) => item.name !== name));
  };

  // Update the quantity
  const updateQuantity = (name, change) => {
    setCart(
      cart.map((item) =>
        item.name === name
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  // total price
  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Order placing
  const placeOrder = () => {
    alert("✅ Your order has been placed successfully!");
    setCart([]);
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography style={{color:"white"}} variant="h4" gutterBottom>
        🍽️ Menu
      </Typography>

      {/* Display Menu */}
      {menuData.map((category, i) => (
        <Box key={i} sx={{ mb: 3 }}>
          <Typography style={{color:"white"}} variant="h5" sx={{ mb: 2 }}>
            {category.category}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
            {category.items.map((item, index) => (
              <Card key={index} sx={{ width: 200, textAlign: "center" }}>
                <CardContent>
                  <Typography variant="h6">{item.name}</Typography>
                  <Typography variant="body2">₹{item.price}</Typography>
                  <Button
                    variant="outlined"
                    size="small"
                    sx={{ mt: 1 }}
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      ))}

      {/*  Cart Section */}
      <Box sx={{ mt: 5 }}>
        <Typography style={{color:"white"}} variant="h5" gutterBottom>
          🛒 Your Cart
        </Typography>

        {cart.length === 0 ? (
          <Typography style={{color:"white"}}>Your cart is empty.</Typography>
        ) : (
          <Box>
            {cart.map((item, index) => (
              <Box
                key={index}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #ddd",
                  py: 1,
                }}
              >
                <Typography style={{color:"white"}}>
                  {item.name} (₹{item.price} × {item.quantity})
                </Typography>
                <Box>
                  <Button onClick={() => updateQuantity(item.name, -1)}>-</Button>
                  <Button onClick={() => updateQuantity(item.name, 1)}>+</Button>
                  <Button color="error" onClick={() => removeFromCart(item.name)}>
                    Remove
                  </Button>
                </Box>
              </Box>
            ))}

            <Typography style={{color:"white"}} variant="h6" sx={{ mt: 2 }}>
              Total: ₹{getTotal()}
            </Typography>

            <Button
              variant="contained"
              color="success"
              sx={{ mt: 2 }}
              onClick={placeOrder}
            >
              Place Order
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
}
