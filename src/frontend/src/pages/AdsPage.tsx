import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, Copy, Download, Image, Zap } from "lucide-react";
import { useState } from "react";

const EXAMPLE_PRODUCT = "Wireless Earbuds Pro";
const EXAMPLE_DESC =
  "Premium wireless earbuds with 40-hour battery life, active noise cancellation, and crystal-clear sound. Perfect for music lovers and professionals on the go.";

interface AdResult {
  shortCaption: string;
  longCaption: string;
  hooks: string[];
  audience: { age: string; interests: string[]; behaviors: string[] };
  productName: string;
  price: string;
}

function generateAdResult(name: string, desc: string): AdResult {
  return {
    shortCaption: `🎧 ${name} — Experience sound like never before. Grab yours before they sell out!`,
    longCaption: `Introducing the ${name} — the last pair of earbuds you'll ever need. ${desc} Join over 50,000 happy customers who've upgraded their audio experience. Limited stock available — order today and get free shipping!`,
    hooks: [
      "🔥 Limited Time Offer",
      "Only 5 Left!",
      "🚀 Free Shipping Today",
      "⭐ Best Seller",
      "📈 Trending Now",
    ],
    audience: {
      age: "18–35 years",
      interests: [
        "Music",
        "Tech Gadgets",
        "Fitness",
        "Podcasts",
        "Work From Home",
      ],
      behaviors: [
        "Online Shoppers",
        "Mobile Users",
        "Early Adopters",
        "Amazon Buyers",
      ],
    },
    productName: name,
    price: "₹1,999",
  };
}

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return { copied, copy };
}

function CopyButton({ text, ocid }: { text: string; ocid: string }) {
  const { copied, copy } = useCopy(text);
  return (
    <button
      type="button"
      onClick={copy}
      data-ocid={ocid}
      className={`flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg font-medium transition-all ${
        copied
          ? "bg-green-100 text-green-600"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function ResultCard({
  title,
  children,
  copyText,
  ocid,
}: {
  title: string;
  children: React.ReactNode;
  copyText: string;
  ocid: string;
}) {
  return (
    <div
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-4"
      data-ocid={ocid}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        <CopyButton text={copyText} ocid={`${ocid}.copy_button`} />
      </div>
      {children}
    </div>
  );
}

export default function AdsPage() {
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AdResult | null>(null);

  const handleGenerate = () => {
    const name = productName.trim() || EXAMPLE_PRODUCT;
    const desc = productDesc.trim() || EXAMPLE_DESC;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(generateAdResult(name, desc));
      setLoading(false);
    }, 2000);
  };

  const handleDownload = () => {
    alert("Ad set downloaded! (mock download)");
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">AI Ad Generator</h1>
        <p className="text-gray-500 text-sm mt-1">
          Generate scroll-stopping ad copy for any product in seconds
        </p>
      </div>

      {/* Form */}
      <div
        className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-6"
        data-ocid="ads.form.panel"
      >
        <div className="space-y-4">
          <div>
            <Label
              htmlFor="ad-product-name"
              className="text-sm font-medium text-gray-700"
            >
              Product Name
            </Label>
            <Input
              id="ad-product-name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder={EXAMPLE_PRODUCT}
              className="mt-1"
              data-ocid="ads.product_name.input"
            />
          </div>
          <div>
            <Label
              htmlFor="ad-product-desc"
              className="text-sm font-medium text-gray-700"
            >
              Product Description
            </Label>
            <Textarea
              id="ad-product-desc"
              value={productDesc}
              onChange={(e) => setProductDesc(e.target.value)}
              placeholder={EXAMPLE_DESC}
              rows={3}
              className="mt-1 resize-none"
              data-ocid="ads.product_description.textarea"
            />
          </div>
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="gradient-purple text-white w-full sm:w-auto"
            data-ocid="ads.generate.button"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Generating Campaign...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Zap size={16} />
                Generate Ad Campaign
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div
          className="flex flex-col items-center justify-center py-12"
          data-ocid="ads.loading_state"
        >
          <div className="spinner mb-4" />
          <p className="text-gray-500 text-sm">
            AI is crafting your perfect campaign...
          </p>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="space-y-4" data-ocid="ads.results.section">
          <ResultCard
            title="Short Caption"
            copyText={result.shortCaption}
            ocid="ads.short_caption.card"
          >
            <p className="text-sm text-gray-700 leading-relaxed">
              {result.shortCaption}
            </p>
          </ResultCard>

          <ResultCard
            title="Long Caption"
            copyText={result.longCaption}
            ocid="ads.long_caption.card"
          >
            <p className="text-sm text-gray-700 leading-relaxed">
              {result.longCaption}
            </p>
          </ResultCard>

          <ResultCard
            title="Marketing Hooks"
            copyText={result.hooks.join(" | ")}
            ocid="ads.hooks.card"
          >
            <div className="flex flex-wrap gap-2">
              {result.hooks.map((hook) => (
                <span
                  key={hook}
                  className="text-xs font-medium bg-purple-50 text-purple-700 px-3 py-1 rounded-full"
                >
                  {hook}
                </span>
              ))}
            </div>
          </ResultCard>

          <ResultCard
            title="Suggested Audience Targeting"
            copyText={`Age: ${result.audience.age} | Interests: ${result.audience.interests.join(", ")} | Behaviors: ${result.audience.behaviors.join(", ")}`}
            ocid="ads.audience.card"
          >
            <div className="space-y-2">
              <div>
                <span className="text-xs text-gray-500 font-medium">
                  Age Range:{" "}
                </span>
                <span className="text-xs text-gray-700">
                  {result.audience.age}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 font-medium block mb-1">
                  Interests
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {result.audience.interests.map((i) => (
                    <span
                      key={i}
                      className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full"
                    >
                      {i}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs text-gray-500 font-medium block mb-1">
                  Behaviors
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {result.audience.behaviors.map((b) => (
                    <span
                      key={b}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ResultCard>

          {/* Banner Mockup */}
          <div
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4"
            data-ocid="ads.banner_mockup.card"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-900">
                Ad Banner Mockup
              </h3>
              <Image size={14} className="text-gray-400" />
            </div>
            <div className="gradient-purple rounded-xl p-6 text-white text-center relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 80% 20%, white 0%, transparent 50%)",
                }}
              />
              <p className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-2">
                🔥 Limited Time Offer
              </p>
              <h2 className="text-xl font-bold mb-1">{result.productName}</h2>
              <p className="text-2xl font-extrabold mb-3">{result.price}</p>
              <button
                type="button"
                className="bg-white text-purple-700 font-bold px-6 py-2 rounded-full text-sm hover:bg-white/90 transition-colors"
              >
                Shop Now →
              </button>
            </div>
          </div>

          <Button
            onClick={handleDownload}
            className="w-full sm:w-auto border border-purple-300 text-purple-700 bg-purple-50 hover:bg-purple-100"
            data-ocid="ads.download.button"
          >
            <Download size={16} className="mr-2" />
            Download Full Ad Set
          </Button>
        </div>
      )}
    </div>
  );
}
