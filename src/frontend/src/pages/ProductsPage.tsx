import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ExternalLink, Filter, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import { type Product, products } from "../data/products";

type Category =
  | "All"
  | "Electronics"
  | "Fashion"
  | "Home"
  | "Fitness"
  | "Beauty";
type PriceRange = "All" | "under500" | "500-2000" | "above2000";
type DemandLevel = "All" | "High" | "Medium" | "Low";

const competitionColors = {
  Low: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  High: "bg-red-100 text-red-700",
};

export default function ProductsPage() {
  const [category, setCategory] = useState<Category>("All");
  const [priceRange, setPriceRange] = useState<PriceRange>("All");
  const [demandLevel, setDemandLevel] = useState<DemandLevel>("All");
  const [loading, setLoading] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({
    category: "All" as Category,
    priceRange: "All" as PriceRange,
    demandLevel: "All" as DemandLevel,
  });

  const handleApplyFilters = () => {
    setLoading(true);
    setTimeout(() => {
      setAppliedFilters({ category, priceRange, demandLevel });
      setLoading(false);
    }, 1500);
  };

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (
        appliedFilters.category !== "All" &&
        p.category !== appliedFilters.category
      )
        return false;
      if (appliedFilters.priceRange === "under500" && p.sellPrice >= 500)
        return false;
      if (
        appliedFilters.priceRange === "500-2000" &&
        (p.sellPrice < 500 || p.sellPrice > 2000)
      )
        return false;
      if (appliedFilters.priceRange === "above2000" && p.sellPrice <= 2000)
        return false;
      if (appliedFilters.demandLevel !== "All") {
        const score = p.demandScore;
        if (appliedFilters.demandLevel === "High" && score < 85) return false;
        if (
          appliedFilters.demandLevel === "Medium" &&
          (score < 70 || score >= 85)
        )
          return false;
        if (appliedFilters.demandLevel === "Low" && score >= 70) return false;
      }
      return true;
    });
  }, [appliedFilters]);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Product Finder</h1>
        <p className="text-gray-500 text-sm mt-1">
          Discover trending products with high profit margins
        </p>
      </div>

      {/* Filters */}
      <div
        className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6"
        data-ocid="products.filter.panel"
      >
        <div className="flex items-center gap-2 mb-3">
          <Filter size={16} className="text-gray-400" />
          <span className="text-sm font-semibold text-gray-700">Filters</span>
        </div>
        <div className="flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[150px]">
            <label
              htmlFor="filter-category"
              className="text-xs text-gray-500 mb-1 block"
            >
              Category
            </label>
            <Select
              value={category}
              onValueChange={(v) => setCategory(v as Category)}
            >
              <SelectTrigger
                id="filter-category"
                data-ocid="products.category.select"
                className="h-9 text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[
                  "All",
                  "Electronics",
                  "Fashion",
                  "Home",
                  "Fitness",
                  "Beauty",
                ].map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label
              htmlFor="filter-price"
              className="text-xs text-gray-500 mb-1 block"
            >
              Price Range
            </label>
            <Select
              value={priceRange}
              onValueChange={(v) => setPriceRange(v as PriceRange)}
            >
              <SelectTrigger
                id="filter-price"
                data-ocid="products.price_range.select"
                className="h-9 text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Prices</SelectItem>
                <SelectItem value="under500">Under ₹500</SelectItem>
                <SelectItem value="500-2000">₹500 – ₹2,000</SelectItem>
                <SelectItem value="above2000">Above ₹2,000</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1 min-w-[150px]">
            <label
              htmlFor="filter-demand"
              className="text-xs text-gray-500 mb-1 block"
            >
              Demand Level
            </label>
            <Select
              value={demandLevel}
              onValueChange={(v) => setDemandLevel(v as DemandLevel)}
            >
              <SelectTrigger
                id="filter-demand"
                data-ocid="products.demand_level.select"
                className="h-9 text-sm"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Levels</SelectItem>
                <SelectItem value="High">High (85+)</SelectItem>
                <SelectItem value="Medium">Medium (70–84)</SelectItem>
                <SelectItem value="Low">Low (&lt;70)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={handleApplyFilters}
            disabled={loading}
            data-ocid="products.apply_filters.button"
            className="gradient-purple text-white h-9 px-5 text-sm"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Filtering...
              </span>
            ) : (
              "Apply Filters"
            )}
          </Button>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div
          className="flex flex-col items-center justify-center py-16"
          data-ocid="products.loading_state"
        >
          <div className="spinner mb-4" />
          <p className="text-gray-500 text-sm">Finding trending products...</p>
        </div>
      )}

      {/* Grid */}
      {!loading && (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-500">
              {filtered.length} products found
            </p>
          </div>
          {filtered.length === 0 ? (
            <div
              className="text-center py-16 bg-white rounded-xl border border-gray-100"
              data-ocid="products.empty_state"
            >
              <p className="text-gray-400 text-lg">
                No products match your filters
              </p>
              <p className="text-gray-400 text-sm mt-1">
                Try adjusting your filter criteria
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              data-ocid="products.list"
            >
              {filtered.map((product: Product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx + 1}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <div
      className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
      data-ocid={`products.item.${index}`}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-36 object-cover"
        />
        <span className="absolute top-2 left-2 text-xs font-semibold bg-white/90 backdrop-blur px-2 py-0.5 rounded-full text-gray-700">
          {product.category}
        </span>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-2">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-base font-bold text-gray-900">
            ₹{product.sellPrice.toLocaleString()}
          </span>
          <span className="text-xs text-gray-400">
            Cost: ₹{product.costPrice.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
            {product.margin}% margin
          </span>
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${competitionColors[product.competition]}`}
          >
            {product.competition} competition
          </span>
        </div>

        <div className="mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <TrendingUp size={11} /> Demand
            </span>
            <span className="text-xs font-semibold text-gray-700">
              {product.demandScore}/100
            </span>
          </div>
          <Progress value={product.demandScore} className="h-1.5" />
        </div>

        <a
          href={product.supplierUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-ocid={`products.item.${index}.button`}
          className="flex items-center justify-center gap-1.5 w-full gradient-purple text-white text-xs font-semibold py-2 rounded-lg hover:opacity-90 transition-opacity"
        >
          <ExternalLink size={12} />
          View Supplier
        </a>
      </div>
    </div>
  );
}
