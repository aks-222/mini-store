import { Product } from "@/types/product";

type ApiProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  images: string[];
};
type Apicategory = {
  name: string;
  slug: string;
  url: string;
};

function toProduct(api: ApiProduct): Product {
  return {
    category: api.category,
    description: api.description,
    id: api.id.toString(),
    name: api.title,
    price: api.price,
    slug: api.id.toString(),
    image: api.images?.[0] ?? api.thumbnail,
  };
}

export async function getProducts(q?: string): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products?limit=0");
  if (!res.ok) {
    throw new Error("failed to get products: getproducts");
  }
  const data: { products: ApiProduct[] } = await res.json();
  const all = data.products.map(toProduct);

  if (!q) return all;
  const term = q.toLowerCase();
  return all.filter((p) => p.name.toLowerCase().includes(term));
}

export async function getProduct(id: string): Promise<Product | null> {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error("failed to get products: getProduct");
  }
  const data: ApiProduct = await res.json();
  return toProduct(data);
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch("https://dummyjson.com/products/categories");
  if (!res.ok) {
    throw new Error("failed to get categories: getCategories");
  }

  const data: Apicategory[] = await res.json();
  return data.map((s) => s.slug);
}
