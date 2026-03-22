import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CheckCircle, ExternalLink, Store } from "lucide-react";
import { useState } from "react";
import { products } from "../data/products";

const SHOPIFY_STEPS = [
  {
    num: 1,
    title: "Create a Shopify Account",
    desc: "Head to shopify.com and sign up for a free 3-day trial. No credit card needed.",
  },
  {
    num: 2,
    title: "Choose a Theme",
    desc: "Browse the Shopify Theme Store and pick a clean, mobile-friendly theme that matches your brand.",
  },
  {
    num: 3,
    title: "Add Your Products",
    desc: "Upload product images, write descriptions, and set your pricing using the data from DropAI.",
  },
  {
    num: 4,
    title: "Set Up Payment Methods",
    desc: "Enable UPI, credit/debit cards, and net banking via Shopify Payments or Razorpay.",
  },
  {
    num: 5,
    title: "Publish & Go Live!",
    desc: 'Click the "Remove password" button in your Shopify admin to publish your store to the world.',
  },
];

export default function StorePage() {
  const [storeName, setStoreName] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<{
    storeName: string;
    product: (typeof products)[0];
  } | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleBuild = () => {
    const name = storeName.trim() || "My DropAI Store";
    const product =
      products.find((p) => p.name === selectedProduct) || products[0];
    setLoading(true);
    setPreview(null);
    setTimeout(() => {
      setPreview({ storeName: name, product });
      setLoading(false);
    }, 2000);
  };

  const toggleStep = (num: number) => {
    setCompletedSteps((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num],
    );
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Store Builder</h1>
        <p className="text-gray-500 text-sm mt-1">
          Preview and launch your Shopify dropshipping store
        </p>
      </div>

      {/* Form */}
      <div
        className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6"
        data-ocid="store.form.panel"
      >
        <div className="space-y-4">
          <div>
            <Label
              htmlFor="store-name"
              className="text-sm font-medium text-gray-700"
            >
              Store Name
            </Label>
            <Input
              id="store-name"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="My Awesome Store"
              className="mt-1"
              data-ocid="store.store_name.input"
            />
          </div>
          <div>
            <Label
              htmlFor="store-product"
              className="text-sm font-medium text-gray-700"
            >
              Select Product
            </Label>
            <Select value={selectedProduct} onValueChange={setSelectedProduct}>
              <SelectTrigger
                id="store-product"
                className="mt-1"
                data-ocid="store.product.select"
              >
                <SelectValue placeholder="Choose a product..." />
              </SelectTrigger>
              <SelectContent>
                {products.map((p) => (
                  <SelectItem key={p.id} value={p.name}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={handleBuild}
            disabled={loading}
            className="gradient-purple text-white w-full sm:w-auto"
            data-ocid="store.build.button"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Building Store...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Store size={16} />
                Build My Store
              </span>
            )}
          </Button>
        </div>
      </div>

      {loading && (
        <div
          className="flex flex-col items-center justify-center py-12"
          data-ocid="store.loading_state"
        >
          <div className="spinner mb-4" />
          <p className="text-gray-500 text-sm">
            Building your storefront preview...
          </p>
        </div>
      )}

      {/* Store Preview */}
      {preview && !loading && (
        <div className="space-y-4" data-ocid="store.preview.section">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Mock Store Header */}
            <div className="bg-gray-900 text-white px-5 py-3 flex items-center justify-between">
              <span className="font-bold text-lg">{preview.storeName}</span>
              <nav className="hidden sm:flex items-center gap-5 text-sm text-gray-300">
                <span className="hover:text-white cursor-pointer">Home</span>
                <span className="hover:text-white cursor-pointer">
                  Products
                </span>
                <span className="hover:text-white cursor-pointer">About</span>
                <span className="hover:text-white cursor-pointer">Contact</span>
              </nav>
            </div>

            {/* Hero */}
            <div
              className="relative h-40 flex items-center px-6 overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #1e1b4b 0%, #4c1d95 50%, #6d28d9 100%)",
              }}
            >
              <div className="text-white">
                <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-1">
                  Now Available
                </p>
                <h2 className="text-2xl font-bold mb-1">
                  {preview.product.name}
                </h2>
                <p className="text-white/70 text-sm mb-3">
                  {preview.product.category} · Top Rated
                </p>
                <button
                  type="button"
                  className="bg-white text-purple-700 font-bold px-4 py-1.5 rounded-lg text-sm"
                >
                  Shop Now
                </button>
              </div>
              <img
                src={preview.product.image}
                alt={preview.product.name}
                className="absolute right-0 top-0 h-full w-48 object-cover opacity-30"
              />
            </div>

            {/* Product Card */}
            <div className="p-6">
              <div className="flex flex-col sm:flex-row gap-6">
                <img
                  src={preview.product.image}
                  alt={preview.product.name}
                  className="w-full sm:w-40 h-36 object-cover rounded-xl"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {preview.product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">
                    Premium quality {preview.product.category.toLowerCase()}{" "}
                    product sourced directly from verified suppliers. Fast
                    shipping, guaranteed satisfaction.
                  </p>
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-2xl font-bold text-gray-900">
                      ₹{preview.product.sellPrice.toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-400 line-through">
                      ₹
                      {Math.round(
                        preview.product.sellPrice * 1.3,
                      ).toLocaleString()}
                    </span>
                    <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      Save {preview.product.margin}%
                    </span>
                  </div>
                  <button
                    type="button"
                    className="gradient-purple text-white px-6 py-2 rounded-lg font-semibold text-sm"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Button
            onClick={() => {
              setCompletedSteps([]);
              setModalOpen(true);
            }}
            data-ocid="store.launch_shopify.button"
            className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6"
          >
            <ExternalLink size={16} className="mr-2" />
            Launch Store on Shopify
          </Button>
        </div>
      )}

      {/* Shopify Steps Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-md"
          data-ocid="store.shopify_steps.dialog"
        >
          <DialogHeader>
            <DialogTitle>Steps to Publish on Shopify</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 mt-2">
            {SHOPIFY_STEPS.map((step) => {
              const done = completedSteps.includes(step.num);
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => toggleStep(step.num)}
                  data-ocid={`store.shopify_step.${step.num}.toggle`}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                    done
                      ? "border-green-200 bg-green-50"
                      : "border-gray-100 bg-gray-50 hover:bg-gray-100"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      done
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {done ? <CheckCircle size={14} /> : step.num}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-semibold ${done ? "text-green-700" : "text-gray-800"}`}
                    >
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
          <Button
            onClick={() => setModalOpen(false)}
            className="mt-2 w-full gradient-purple text-white"
            data-ocid="store.shopify_steps.close_button"
          >
            Done
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
