import { defineStore } from 'pinia'

export const usePriceFilterStore = defineStore('priceFilter', {
  state: () => ({
    minPriceRange: 0,
    maxPriceRange: 0,
  }),

  actions: {
    setMinMaxRange(min: number, max: number) {
      this.minPriceRange = Math.min(min, this.minPriceRange)
      this.maxPriceRange = Math.max(max, this.maxPriceRange)
    },

    reset() {
      this.minPriceRange = 0
      this.maxPriceRange = 0
    },
  },
})
