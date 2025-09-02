import { create } from 'zustand'
import axios from 'axios'

interface Product {
  id: string
  name: string
  description?: string
  price: number
  stock: number
  total_sold: number
  supplierId: string
  createdAt: Date
}

interface CreateProductType {
  userId: string
  name: string,
  description: string,
  price: number,
  stock: number,
  total_sold: number,
}

interface UpdateProductType {
  name: string,
  description: string,
  price: number,
  stock: number,
  total_sold: number,
}

interface UseProductState {
  products: Product[]
  getMyProducts: (supplierId: string) => Promise<Product[]>
  deleteMyProducts: (supplierId: string, productId: string) => Promise<void>,
  createProduct: (data: CreateProductType) => Promise<Product>
  editMyProduct: (data: UpdateProductType, supplierId: string, productId: string) => Promise<Product[]>,
}

export const useProductStore = create<UseProductState>((set, get) => ({
  products: [],
  getMyProducts: async (supplierId: string) => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/product/${supplierId}`)
    const data: Product[] = res.data.data
    set({ products: data })
    return data
  },
  deleteMyProducts: async (supplierId: string, productId: string) => {
    set({
      products: get().products.filter((p) => p.id !== productId),
    })
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/product/${supplierId}/${productId}`)
      console.log(`${import.meta.env.VITE_API_URL}/product/${supplierId}/${productId}`)
    } catch (error) {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/product/${supplierId}`)
      set({ products: res.data.data })
      throw error
    }
  },
  createProduct: async (productData) => {
    const res = await axios.post(`${import.meta.env.VITE_API_URL}/product`, productData)
    const newProduct: Product = res.data.data
    set({ products: [...get().products, newProduct] })
    return newProduct
  },
  editMyProduct: async (data: UpdateProductType, supplierId: string, productId: string) => {
    try {
      const response = await axios.patch(`${import.meta.env.VITE_API_URL}/product/${supplierId}/${productId}`, data)
      console.log(`${import.meta.env.VITE_API_URL}/product/${supplierId}/${productId}`)
      console.log('Data: ', response.data.data)
      set({
        products: response.data.data
      })
      return response.data.data
    } catch (error) {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/product/${supplierId}`)
      set({ products: res.data.data })
      throw error
    }
  },
}))
