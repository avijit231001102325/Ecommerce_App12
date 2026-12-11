
const persistenceMiddleware = (store) => (next) => (action) => {
  const result = next(action);

  if (
    action.type.startsWith("cart/") ||
    action.type.startsWith("auth/") ||
    action.type.startsWith("orders/")
  ) {
    const state = store.getState();

    localStorage.setItem(
      "cart",
      JSON.stringify(state.cart.items)
    );

    localStorage.setItem(
      "user",
      JSON.stringify(state.auth.user)
    );

    localStorage.setItem(
      "orders",
      JSON.stringify(state.orders.items)
    );
  }

  return result;
};

export default persistenceMiddleware;
