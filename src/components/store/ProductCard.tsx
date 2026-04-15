"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: {
    _id: string;
    title: string;
    description: string;
    realPrice: number;
    offerPrice: number;
    category: string;
    images: string[];
  };
  inventory?: {
    currentStock: number;
    preOrderEnabled: boolean;
  };
}

export function ProductCard({ product, inventory }: ProductCardProps) {
  const discount = Math.round(
    ((product.realPrice - product.offerPrice) / product.realPrice) * 100
  );
  const isOutOfStock = !inventory || inventory.currentStock === 0;
  const canPreOrder = inventory?.preOrderEnabled && isOutOfStock;

  return (
    <div className="group relative overflow-hidden rounded-lg border bg-card transition-all hover:shadow-lg">
      <Link href={`/products/${product._id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              No Image
            </div>
          )}
          {discount > 0 && (
            <Badge className="absolute left-2 top-2 bg-destructive">
              -{discount}%
            </Badge>
          )}
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/products/${product._id}`}>
          <h3 className="mb-1 line-clamp-1 text-lg font-semibold transition-colors hover:text-primary">
            {product.title}
          </h3>
        </Link>
        <p className="mb-2 text-sm text-muted-foreground">{product.category}</p>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            ${product.offerPrice.toFixed(2)}
          </span>
          {discount > 0 && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.realPrice.toFixed(2)}
            </span>
          )}
        </div>
        <div className="mt-3">
          {isOutOfStock ? (
            canPreOrder ? (
              <Button className="w-full" disabled>
                Pre-order
              </Button>
            ) : (
              <Button className="w-full" disabled variant="secondary">
                Out of Stock
              </Button>
            )
          ) : (
            <Button className="w-full" asChild>
              <Link href={`/products/${product._id}`}>Add to Cart</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}