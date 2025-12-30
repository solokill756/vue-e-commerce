import { http } from "@/libs/http";
import type { CategoryType } from "@/types/categoryType";

export const categoryService = {

  async getCategories(): Promise<CategoryType[]> {
    const res = await http.get('/categories');
    return res.data;
  }
}

