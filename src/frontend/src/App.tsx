import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import AdsPage from "./pages/AdsPage";
import HomePage from "./pages/HomePage";
import PricingPage from "./pages/PricingPage";
import ProductsPage from "./pages/ProductsPage";
import StorePage from "./pages/StorePage";

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile topbar */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-100 sticky top-0 z-10">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="text-gray-600 hover:text-gray-900"
            data-ocid="topbar.menu.button"
          >
            <Menu size={22} />
          </button>
          <span className="font-bold text-gray-900">
            Drop<span className="text-purple-600">AI</span>
          </span>
        </header>
        <main className="flex-1">
          <Outlet />
        </main>
        <footer className="px-6 py-4 border-t border-gray-100 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-600 transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}

const rootRoute = createRootRoute({ component: Layout });
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: ProductsPage,
});
const adsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ads",
  component: AdsPage,
});
const storeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/store",
  component: StorePage,
});
const pricingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/pricing",
  component: PricingPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  productsRoute,
  adsRoute,
  storeRoute,
  pricingRoute,
]);
const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster />
    </>
  );
}
