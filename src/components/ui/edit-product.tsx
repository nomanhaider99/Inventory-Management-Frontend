import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import { useProductStore } from "@/services/product"
import { useAuthStore } from "@/services/auth"

const productSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().min(1, "Description is required"),
    price: z.coerce.number().positive("Price must be greater than 0"),
    stock: z.coerce.number().int().nonnegative("Stock must be 0 or more"),
    total_sold: z.coerce.number().int().nonnegative().default(0),
})

type ProductForm = z.infer<typeof productSchema>

interface EditProductProps {
    trigger: React.ReactElement
    name: string
    description: string
    price: number
    stock: number
    total_sold: number,
    productId: string,
}

const EditProduct = ({
    trigger,
    name,
    description,
    price,
    stock,
    total_sold,
    productId
}: EditProductProps) => {
    const form = useForm<ProductForm>({
        resolver: zodResolver(productSchema) as any,
        defaultValues: {
            name,
            description,
            price,
            stock,
            total_sold,
        },
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string>()
    const [success, setSuccess] = useState<string>()
    const [open, setOpen] = useState(false)
    const { editMyProduct } = useProductStore();
    const { user } = useAuthStore();

    const onSubmit = async (values: ProductForm) => {
        setLoading(true)
        setError(undefined)
        setSuccess(undefined)

        try {
            await editMyProduct(values, user?.id!, productId)
            setSuccess("Product updated successfully")
            setOpen(false)
            setSuccess(undefined)
        } catch (err: any) {
            console.log(err)
            setError("Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContent className="max-w-md">
                <DialogHeader>
                    <DialogTitle>Edit Product</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Product name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Product description" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="price"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Price</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="Price" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="stock"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Stock</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="Stock quantity" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="total_sold"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Total Sold</FormLabel>
                                    <FormControl>
                                        <Input type="number" placeholder="Total sold" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {error && <div className="text-red-500 font-medium">{error}</div>}
                        {success && (
                            <div className="text-green-500 font-medium">{success}</div>
                        )}
                        <Button disabled={loading} type="submit" className="w-full mt-2 cursor-pointer">
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <Loader2 className="animate-spin h-4 w-4" />
                                    Updating...
                                </span>
                            ) : (
                                "Update"
                            )}
                        </Button>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

export default EditProduct
