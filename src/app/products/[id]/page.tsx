import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProductById } from "@/lib/actions/product";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage(props: ProductDetailPageProps) {
  const params = await props.params;
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  const discount = Math.round(
    ((product.realPrice - product.offerPrice) / product.realPrice) * 100
  );
  const isOutOfStock =
    !product.inventory || product.inventory.currentStock === 0;
  const canPreOrder =
    product.inventory?.preOrderEnabled && isOutOfStock;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-4 flex gap-2">
          <Link
            href="/products"
            className="text-sm text-muted-foreground hover:text-primary"
          >
            Products
          </Link>
          <span className="text-sm text-muted-foreground">/</span>
          <span className="text-sm text-muted-foreground">
            {product.title}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-lg border bg-muted">
              {product.images[0] ? (
                <Image
                  src={product.images[0]}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  No Image
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img: string, i: number) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-lg border bg-muted"
                >
                  <Image src={img} alt={`${product.title} ${i}`} fill />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-2">
                {product.category}
              </Badge>
              <h1 className="text-3xl font-bold">{product.title}</h1>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-primary">
                ${product.offerPrice.toFixed(2)}
              </span>
              {discount > 0 && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    ${product.realPrice.toFixed(2)}
                  </span>
                  <Badge variant="destructive">-{discount}% OFF</Badge>
                </>
              )}
            </div>

            <div className="space-y-2">
              <h2 className="font-semibold">Description</h2>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="font-medium">Availability</p>
                  <p className="text-sm text-muted-foreground">
                    {isOutOfStock
                      ? canPreOrder
                        ? "Pre-order available"
                        : "Out of stock"
                        : `${product.inventory?.currentStock} in stock`}
                  </p>
                </div>
                {product.inventory?.currentStock <=
                  product.inventory?.lowStockThreshold && (
                  <Badge variant="warning">Low Stock</Badge>
                )}
              </div>
            </div>

            <div className="space-y-2">
              {canPreOrder ? (
                <Button className="w-full" size="lg" disabled>
                  Pre-order Now
                </Button>
              ) : isOutOfStock ? (
                <Button className="w-full" size="lg" disabled variant="secondary">
                  Out of Stock
                </Button>
              ) : (
                <div className="flex gap-4">
                  <Button className="flex-1" size="lg" asChild>
                    <Link href={`/cart?add=${product._id}`}>Add to Cart</Link>
                  </Button>
                  <Button className="flex-1" size="lg" asChild>
                    <Link href={`/checkout?item=${product._id}`}>Buy Now</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}