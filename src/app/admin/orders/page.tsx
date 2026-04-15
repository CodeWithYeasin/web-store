import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getAllOrders } from "@/lib/actions/admin-orders";

export default async function AdminOrdersPage() {
  const { orders } = await getAllOrders();

  return (
    <div className="p-8">
      <h1 className="mb-8 text-3xl font-bold">Orders</h1>

      <div className="rounded-lg border">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="p-4 text-left font-medium">Order ID</th>
              <th className="p-4 text-left font-medium">Customer</th>
              <th className="p-4 text-left font-medium">Items</th>
              <th className="p-4 text-left font-medium">Total</th>
              <th className="p-4 text-left font-medium">Status</th>
              <th className="p-4 text-left font-medium">Payment</th>
              <th className="p-4 text-left font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order: any) => (
              <tr key={order._id} className="border-b">
                <td className="p-4">
                  <span className="font-mono text-sm">
                    #{order._id.slice(-8)}
                  </span>
                </td>
                <td className="p-4">
                  <p className="font-medium">{order.shippingAddress.fullName}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.shippingAddress.city}, {order.shippingAddress.country}
                  </p>
                </td>
                <td className="p-4">{order.items.length} items</td>
                <td className="p-4 font-medium">
                  ${order.totalAmount.toFixed(2)}
                </td>
                <td className="p-4">
                  <Badge
                    variant={
                      order.status === "DELIVERED"
                        ? "success"
                        : order.status === "CANCELLED"
                        ? "destructive"
                        : "outline"
                    }
                  >
                    {order.status}
                  </Badge>
                </td>
                <td className="p-4">
                  <Badge
                    variant={
                      order.paymentStatus === "PAID"
                        ? "success"
                        : order.paymentStatus === "FAILED"
                        ? "destructive"
                        : "warning"
                    }
                  >
                    {order.paymentStatus}
                  </Badge>
                </td>
                <td className="p-4 text-sm text-muted-foreground">
                  {new Date(order.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}