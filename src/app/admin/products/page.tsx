import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getAllProducts } from "@/lib/actions/admin-products";
import { deleteProduct } from "@/lib/actions/product";

export default async function AdminProductsPage() {
  const { products } = await getAllProducts();

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button asChild>
          <Link href="/admin/products/new">Add Product</Link>
        </Button>
      </div>

      <div className="rounded-lg border">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="p-4 text-left font-medium">Product</th>
              <th className="p-4 text-left font-medium">Category</th>
              <th className="p-4 text-left font-medium">Price</th>
              <th className="p-4 text-left font-medium">Stock</th>
              <th className="p-4 text-left font-medium">Status</th>
              <th className="p-4 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product: any) => (
              <tr key={product._id} className="border-b">
                <td className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-muted" />
                    <div>
                      <p className="font-medium">{product.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {product.description.slice(0, 50)}...
                      </p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <Badge variant="outline">{product.category}</Badge>
                </td>
                <td className="p-4">
                  <div>
                    <p className="font-medium">${product.offerPrice}</p>
                    {product.realPrice > product.offerPrice && (
                      <p className="text-sm text-muted-foreground line-through">
                        ${product.realPrice}
                      </p>
                    )}
                  </div>
                </td>
                <td className="p-4">
                  <span
                    className={
                      (product.inventory?.currentStock || 0) <=
                      (product.inventory?.lowStockThreshold || 10)
                        ? "text-destructive"
                        : ""
                    }
                  >
                    {product.inventory?.currentStock || 0}
                  </span>
                </td>
                <td className="p-4">
                  {product.isActive ? (
                    <Badge variant="success">Active</Badge>
                  ) : (
                    <Badge variant="secondary">Inactive</Badge>
                  )}
                </td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/admin/products/${product._id}`}>Edit</Link>
                    </Button>
                    <form action={deleteProduct.bind(null, product._id)}>
                      <Button variant="destructive" size="sm" type="submit">
                        Delete
                      </Button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}