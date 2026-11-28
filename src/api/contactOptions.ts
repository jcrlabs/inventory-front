import { apiClient } from './client'
import type { ContactOption, ListResponse, CreateContactOptionInput } from '../types'

export const contactOptionsApi = {
  list: async (): Promise<ListResponse<ContactOption>> => {
    const res = await apiClient.get<ListResponse<ContactOption>>('/contact-options')
    return res.data
  },

  get: async (id: string): Promise<ContactOption> => {
    const res = await apiClient.get<ContactOption>(`/contact-options/${id}`)
    return res.data
  },

  create: async (data: CreateContactOptionInput): Promise<ContactOption> => {
    const res = await apiClient.post<ContactOption>('/contact-options', data)
    return res.data
  },

  update: async (id: string, data: CreateContactOptionInput): Promise<ContactOption> => {
    const res = await apiClient.put<ContactOption>(`/contact-options/${id}`, data)
    return res.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/contact-options/${id}`)
  },
}
