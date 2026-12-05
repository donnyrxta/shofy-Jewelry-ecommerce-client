import "../styles/relief.css";
import { CartProvider } from "@/components/relief/CartContext";

export default function App({ Component, pageProps }) {
  return <CartProvider><Component {...pageProps} /></CartProvider>;
}
