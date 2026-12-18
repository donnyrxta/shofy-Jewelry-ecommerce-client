import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/relief.css";
import { Provider } from "react-redux";
import store from "@/redux/store";
import { CartProvider } from "@/components/relief/CartContext";

import Campaign from "@/components/relief/Campaign";

export default function App({ Component, pageProps }) {
  return <Provider store={store}><CartProvider><Campaign product={pageProps.product} /><Component {...pageProps} /></CartProvider></Provider>;
}
