import { brandService } from "@/services/brandService";
import type { BrandType } from "@/types/brandType";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useBrandStore = defineStore("brand", () => {

  const isLoading = ref(false);
  const results = ref<{ data: BrandType[]; error: string }>({
    data: [],
    error: '',
  });

  const fetchBrands = async () => {
    isLoading.value = true;
    try {
      const brands = await brandService.getBrands();

      results.value = { data: brands, error: '' };
    } catch (error) {
      console.error('Error fetching brands:', error);
      results.value = { data: [], error: 'Failed to fetch brands' };
    } finally {
      isLoading.value = false;
    }
  };

  return {
    isLoading,
    results,
    fetchBrands,
  };
});
