import { useAuthStore } from "@/services/auth"
import { Button } from "./button"
import { useProductStore } from "@/services/product"
import { useEffect } from "react"
import CreateProduct from "./create-product"
import EditProduct from "./edit-product"

const Inventory = () => {
  const { user } = useAuthStore();
  const { getMyProducts, products, deleteMyProducts } = useProductStore();
  useEffect(() => {
    const fetchProducts = () => {
      getMyProducts(user?.id!)
    }
    fetchProducts();
  }, [user]);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Inventory</h2>
        <CreateProduct
          trigger={<Button variant="outline" className="cursor-pointer">
            Add Product
          </Button>}
        />
      </div>
      <div className="overflow-x-auto border rounded-lg shadow-sm">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-sm font-medium">
              <th className="p-3 border-b">Name</th>
              <th className="p-3 border-b">Description</th>
              <th className="p-3 border-b">Price</th>
              <th className="p-3 border-b">Stock</th>
              <th className="p-3 border-b">Total Sold</th>
              <th className="p-3 border-b text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="hover:bg-gray-50 transition-colors text-sm"
              >
                <td className="p-3 border-b">{product.name}</td>
                <td className="p-3 border-b">{product.description}</td>
                <td className="p-3 border-b">${product.price}</td>
                <td className="p-3 border-b">{product.stock}</td>
                <td className="p-3 border-b">{product.total_sold}</td>
                <td className="p-3 border-b text-right space-x-2">
                  <EditProduct
                    trigger={<Button variant="outline" className="cursor-pointer" size="sm">Edit</Button>}
                    description={product.description!}
                    name={product.name}
                    price={product.price}
                    stock={product.stock}
                    total_sold={product.total_sold}
                    productId={product.id}
                    key={product.id}
                   />
                  <Button onClick={() => deleteMyProducts(user?.id!, product.id)} variant="destructive" size="sm" className="cursor-pointer">Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Inventory
