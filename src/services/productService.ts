import { http } from "@/libs/http";
import type { ProductType } from "@/types/productType";
import type { SearchParams } from "@/types/searchParams";


export const productService = {

  sortProducts(products: ProductType[], sortBy: string): ProductType[] {
    switch (sortBy) {
      case 'featured':
        return products;
      case 'price-high':
        return products.sort((a, b) => b.price - a.price);
      case 'price-low':
        return products.sort((a, b) => a.price - b.price);
      default:
        return products;
    }
  },

  searchProducts(params: SearchParams, products: ProductType[]): ProductType[] {
    try {
      const filteredProducts = products.filter((product) => {
        let isMatch = true;
        if (params.query) {
          const queryLower = params.query.toLowerCase();
          isMatch =
            isMatch &&
            (product.name.toLowerCase().includes(queryLower) ||
              product.description.toLowerCase().includes(queryLower));
        }
        if (params.categoryId) {
          isMatch = isMatch && product.categoryId === Number(params.categoryId);
        }
        if (params.brandIds && params.brandIds.length > 0) {
          isMatch = isMatch && params.brandIds.includes(product.brandId);
        }
        if (params.minPrice !== undefined) {
          isMatch = isMatch && product.price >= params.minPrice;
        }
        if (params.maxPrice !== undefined) {
          isMatch = isMatch && product.price <= params.maxPrice;
        }
        if (params.rating !== undefined) {
          isMatch = isMatch && Math.round(product.rating) === params.rating;
        }
        if (params.freeShipping !== undefined) {
          isMatch = isMatch && product.freeShipping === params.freeShipping;
        }

        return isMatch;
      });

      return filteredProducts;
    } catch (error) {
      console.error('Error searching products:', error);
      throw error;
    }
  },

  async getProducts(): Promise<ProductType[]> {
    const res = await http.get('/products');
    return res.data
  }
}


