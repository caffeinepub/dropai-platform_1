import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Package,
  Search,
  Star,
  Store,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { label: "Active Users", value: "10,000+", icon: Users },
  { label: "Winning Products", value: "500+", icon: Package },
  { label: "Revenue Generated", value: "₹2Cr+", icon: TrendingUp },
  { label: "Success Rate", value: "98%", icon: Star },
];

const features = [
  {
    icon: Search,
    title: "Product Finder",
    description:
      "Discover high-margin trending products across every niche. AI-powered demand scoring helps you pick winners before they go viral.",
    path: "/products",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Zap,
    title: "AI Ad Generator",
    description:
      "Generate scroll-stopping ad copy, hooks, and audience targeting in seconds. No copywriting skills needed — just paste your product.",
    path: "/ads",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Store,
    title: "Store Builder",
    description:
      "Preview and launch a fully designed Shopify store in minutes. Get a step-by-step guide to go live and start selling today.",
    path: "/store",
    color: "bg-green-50 text-green-600",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl mx-6 mt-6 gradient-purple text-white">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 70% 50%, white 0%, transparent 60%)",
          }}
        />
        <div className="relative px-8 py-16 md:py-20 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide">
              🚀 AI-Powered Dropshipping
            </span>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              Find Winning Products.
              <br />
              Build Your Dropshipping Empire.
            </h1>
            <p className="text-white/80 text-base mb-8 leading-relaxed">
              DropAI gives you AI-powered tools to discover trending products,
              generate converting ad campaigns, and launch your store — all in
              one platform.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/products"
                data-ocid="hero.find_products.button"
                className="flex items-center gap-2 bg-white text-purple-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors text-sm"
              >
                <Search size={16} />
                Find Products
              </Link>
              <Link
                to="/ads"
                data-ocid="hero.generate_ads.button"
                className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
              >
                <Zap size={16} />
                Generate Ads
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mx-6 mt-6"
        data-ocid="home.stats.section"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i, duration: 0.4 }}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center"
          >
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      {/* Features */}
      <section className="mx-6 mt-8 mb-10" data-ocid="home.features.section">
        <h2 className="text-xl font-bold text-gray-900 mb-5">
          Everything You Need to Win
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * i, duration: 0.4 }}
              className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col"
              data-ocid={`home.feature.${i + 1}.card`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.color}`}
              >
                <f.icon size={20} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 flex-1 leading-relaxed">
                {f.description}
              </p>
              <Link
                to={f.path}
                data-ocid={`home.feature.${i + 1}.button`}
                className="mt-4 flex items-center gap-1 text-purple-600 text-sm font-medium hover:gap-2 transition-all"
              >
                Try Now <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
