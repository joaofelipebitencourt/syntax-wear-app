import { Outlet, createFileRoute } from "@tanstack/react-router";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { CartProvider } from "../../contexts/CartProvider";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});
function AppLayout() {
  return (
    <CartProvider>
      <div>
        <Header />

        <Outlet />

        <Footer />
      </div>
    </CartProvider>
  );
}
