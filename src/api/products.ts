import { apiClient } from './client'
import type {
  Product,
  ProductImage,
  PaginatedResponse,
  ProductFilters,
  CreateProductInput,
  UpdateProductInput,
} from '../types'

export const productsApi = {
  list: async (filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> => {
    const params = new URLSearchParams()
    if (filters.search) params.set('search', filters.search)
    if (filters.category_id) params.set('category_id', filters.category_id)
    if (filters.contact_option_id) params.set('contact_option_id', filters.contact_option_id)
    if (filters.status) params.set('status', filters.status)
    if (filters.paid !== undefined) params.set('paid', String(filters.paid))
    if (filters.page) params.set('page', String(filters.page))
    if (filters.page_size) params.set('page_size', String(filters.page_size))
    if (filters.sort_by) params.set('sort_by', filters.sort_by)
    if (filters.sort_order) params.set('sort_order', filters.sort_order)

    const res = await apiClient.get<PaginatedResponse<Product>>(`/products?${params}`)
    return res.data
  },

  get: async (id: string): Promise<Product> => {
    const res = await apiClient.get<Product>(`/products/${id}`)
    return res.data
  },

  create: async (data: CreateProductInput): Promise<Product> => {
    const res = await apiClient.post<Product>('/products', data)
    return res.data
  },

  update: async (id: string, data: UpdateProductInput): Promise<Product> => {
    const res = await apiClient.put<Product>(`/products/${id}`, data)
    return res.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`)
  },

  // Legacy single-image upload (used from ProductForm on create/edit)
  uploadImage: async (id: string, file: File): Promise<{ image_url: string }> => {
    const formData = new FormData()
    formData.append('image', file)
    const res = await apiClient.post<{ image_url: string }>(
      `/products/${id}/image`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return res.data
  },

  // Multi-image gallery
  addImage: async (id: string, file: File): Promise<ProductImage> => {
    const formData = new FormData()
    formData.append('image', file)
    const res = await apiClient.post<ProductImage>(
      `/products/${id}/images`,
      formData,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    )
    return res.data
  },

  deleteImage: async (productId: string, imageId: string): Promise<void> => {
    await apiClient.delete(`/products/${productId}/images/${imageId}`)
  },
}
