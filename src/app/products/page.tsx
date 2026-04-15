import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/store/ProductCard";
import { getAllProducts, getCategories } from "@/lib/actions/product";

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    page?: string;
  }>;
}

export default async function ProductsPage(props: ProductsPageProps) {
  const searchParams = await props.searchParams;
  const category = searchParams.category;
  const search = searchParams.search;
  const page = Number(searchParams.page) || 1;

  const { products, total, totalPages } = await getAllProducts({
    category,
    search,
    page,
  });
  const categories = await getCategories();

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold">Products</h1>

        <div className="mb-6 flex flex-col gap-4 md:flex-row">
          <form className="flex-1" action="/products" method="GET">
            <div className="flex gap-2">
              <Input
                name="search"
                placeholder="Search products..."
                defaultValue={search}
                className="flex-1"
              />
              <Button type="submit">Search</Button>
            </div>
          </form>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          <Button
            variant={!category ? "default" : "outline"}
            size="sm"
            asChild
          >
            <Link href="/products">All</Link>
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? "default" : "outline"}
              size="sm"
              asChild
            >
              <Link href={`/products?category=${cat}`}>{cat}</Link>
            </Button>
          ))}
        </div>

        <div className="mb-4 text-muted-foreground">
          Showing {products.length} of {total} products
        </div>

        {products.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-lg text-muted-foreground">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {page > 1 && (
              <Button variant="outline" asChild>
                <Link href={`/products?page=${page - 1}`}>Previous</Link>
              </Button>
            )}
            {page < totalPages && (
              <Button variant="outline" asChild>
                <Link href={`/products?page=${page + 1}`}>Next</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}