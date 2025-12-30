import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { SearchParams } from '../types/searchParams'
import type { ProductType } from '../types/productType'
import { productService } from '@/services/productService'


export const useProductSearchStore = defineStore('productSearch', () => {

  // ===== STATE =====
  const searchQuery = ref<SearchParams>({
    query: '',
    freeShipping: false
  })

  const isLoading = ref(false)
  const allProducts = ref<ProductType[]>([])
  const filteredProducts = ref<ProductType[]>([])

  const results = ref<{
    data: ProductType[]
    displayData: ProductType[]
    error: string
  }>({
    data: [],
    displayData: [],
    error: ''
  })

  const page = ref(1)
  const pageSize = ref(16)
  const totalPages = ref(1)

  let debounceTimer: ReturnType<typeof setTimeout> | null = null

  // ===== GETTERS (computed) =====
  const getTotalPages = () =>
    Math.ceil(filteredProducts.value.length / pageSize.value) || 1

  // ===== ACTIONS =====
  const initializeProducts = async () => {
    isLoading.value = true
    try {
      allProducts.value = await productService.getProducts()
      filteredProducts.value = allProducts.value

      totalPages.value = getTotalPages()
      results.value = {
        data: filteredProducts.value,
        displayData: filteredProducts.value.slice(0, pageSize.value),
        error: ''
      }
    } catch (err) {
      console.error(err)
      results.value = {
        data: [],
        displayData: [],
        error: 'Failed to initialize products'
      }
    } finally {
      isLoading.value = false
    }
  }

  const filterProducts = () => {
    try {
      filteredProducts.value = productService.searchProducts(
        searchQuery.value,
        allProducts.value
      )

      totalPages.value = getTotalPages()

      const start = (page.value - 1) * pageSize.value
      const end = start + pageSize.value

      results.value = {
        data: filteredProducts.value,
        displayData: filteredProducts.value.slice(start, end),
        error: ''
      }
    } catch {
      results.value = {
        data: [],
        displayData: [],
        error: 'Product search error'
      }
    }
  }

  const changePage = (newPage: number) => {
    page.value = newPage
    filterProducts()
  }

  const changePageSize = (newSize: number) => {
    pageSize.value = newSize
    page.value = 1
    filterProducts()
  }

  const sortProducts = (sortBy: string) => {
    results.value.displayData = productService.sortProducts(
      results.value.displayData,
      sortBy
    )
  }

  // ===== WATCH (debounce search) =====
  watch(
    () => searchQuery.value.query,
    () => {
      if (debounceTimer) clearTimeout(debounceTimer)
      debounceTimer = setTimeout(() => {
        page.value = 1
        filterProducts()
      }, 300)
    }
  )

  return {
    // state
    searchQuery,
    results,
    isLoading,
    page,
    pageSize,
    totalPages,

    // actions
    initializeProducts,
    filterProducts,
    changePage,
    changePageSize,
    sortProducts
  }
})
