import { categoryService } from "@/services/categoryService";
import type { CategoryType } from "@/types/categoryType";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useCategoryStore = defineStore("category", () => {
  const isLoading = ref(false);
  const results = ref<{ data: CategoryType[]; error: string }>({
    data: [],
    error: '',
  });
  const fetchCategories = async () => {
    isLoading.value = true;
    try {
      const cats = await categoryService.getCategories();

      results.value = { data: cats, error: '' };
    } catch (error) {
      console.error('Error fetching categories:', error);
      results.value = { data: [], error: 'Failed to fetch categories' };
    } finally {
      isLoading.value = false;
    }
  }

  return {
    isLoading,
    results,
    fetchCategories,
  }

});
