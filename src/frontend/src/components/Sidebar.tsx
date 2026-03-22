import { Link, useLocation } from "@tanstack/react-router";
import { CreditCard, Home, Search, Store, User, X, Zap } from "lucide-react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { label: "Home", icon: Home, path: "/" },
  { label: "Product Finder", icon: Search, path: "/products" },
  { label: "AI Ads", icon: Zap, path: "/ads" },
  { label: "Store Builder", icon: Store, path: "/store" },
  { label: "Pricing", icon: CreditCard, path: "/pricing" },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 z-30 flex flex-col gradient-sidebar transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="w-9 h-9 gradient-purple rounded-xl flex items-center justify-center flex-shrink-0">
            <Zap size={18} className="text-white" />
          </div>
          <span className="text-white text-xl font-bold tracking-tight">
            Drop<span className="text-purple-400">AI</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto text-white/50 hover:text-white lg:hidden"
            data-ocid="sidebar.close_button"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive =
              item.path === "/"
                ? currentPath === "/"
                : currentPath.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                data-ocid={`nav.${item.label.toLowerCase().replace(/ /g, "_")}.link`}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-purple-600 text-white shadow-lg"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User block */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white/5">
            <div className="w-8 h-8 rounded-full gradient-purple flex items-center justify-center">
              <User size={14} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">
                Free Plan
              </p>
              <p className="text-white/40 text-xs">Upgrade for more</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
