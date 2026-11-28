import { Product } from "@/types/product";

type ApiProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

function toProduct(api: ApiProduct): Product {
  return {
    category: api.category,
    description: api.description,
    id: api.id.toString(),
    name: api.title,
    price: api.price,
    slug: api.id.toString(),
    image: api.image,
  };
}

export async function getProducts(q?: string): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products");
  if (!res.ok) {
    throw new Error("failed to get products: getproducts");
  }
  const data: ApiProduct[] = await res.json();
  const all = data.map(toProduct);

  if (!q) return all;
  const term = q.toLowerCase();
  return all.filter((p) => p.name.toLowerCase().includes(term));
}

export async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!res.ok) {
    throw new Error("failed to get products: getProduct");
  }
  const data: ApiProduct = await res.json();
  return toProduct(data);
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  if (!res.ok) {
    throw new Error("failed to get categories: getCategories");
  }
  const data: string[] = await res.json();
  return data;
}
