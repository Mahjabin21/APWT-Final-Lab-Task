import { cacheLife } from "next/cache";
import { api, extractData, getErrorMessages, sortNewestFirst } from "@/lib/api";
import type { Product } from "@/types/product";
import ErrorAlert from "@/custom_components/ErrorAlert";
import RenderInfo from "@/custom_components/RenderInfo";

export default async function SsgPage() {
  "use cache";
  cacheLife("max");

  let products: Product[] = [];
  let errors: string[] = [];
  try {
    const response = await api.get("/products");
    products = sortNewestFirst(extractData<Product[]>(response.data));
  } catch (error) {
    errors = getErrorMessages(error);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">SSG — Static Site Generation</h1>
      <RenderInfo label="SSG (build time)" />
      <ErrorAlert messages={errors} />
      <ul className="list-inside list-disc space-y-1">
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}
