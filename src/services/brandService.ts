import { http } from '@/libs/http';
import type { BrandType } from '@/types/brandType';

export const brandService =  {
  async getBrands(): Promise<BrandType[]> {
    const res = await http.get('/brands');
    return res.data;
  }
}


