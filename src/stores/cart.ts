import { persistentAtom } from '@nanostores/persistent';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type CartStore = Record<string, CartItem>;

// Use persistentAtom with JSON encoding/decoding for complex objects
export const cartItems = persistentAtom<CartStore>('cart', {}, {
  encode: JSON.stringify,
  decode: JSON.parse
});

export function addToCart(product: Omit<CartItem, 'quantity'>, quantity: number) {
  const currentCart = cartItems.get();
  const existing = currentCart[product.id];
  
  if (existing) {
    cartItems.set({
      ...currentCart,
      [product.id]: {
        ...existing,
        quantity: existing.quantity + quantity,
      },
    });
  } else {
    cartItems.set({
      ...currentCart,
      [product.id]: {
        ...product,
        quantity,
      },
    });
  }
}

export function removeFromCart(productId: string) {
  const currentCart = { ...cartItems.get() };
  delete currentCart[productId];
  cartItems.set(currentCart);
}

export function clearCart() {
  cartItems.set({});
}
