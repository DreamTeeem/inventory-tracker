


import { Product } from "./Product.js";

import type { DiscountableProduct } from "../interfaces/DiscountableProduct.js";



export class PhysicalProduct extends Product implements DiscountableProduct {

  weight: number;

    constructor(sku: string, name: string, price: number, weight: number) {
      super(sku, name, price);
      this.weight = weight;
  }

    override getPriceWithTax(): number {
      return this.price * 1.10;
}

    get formattedWeight(): string {
      return `${this.weight} kg`;
}

applyDiscount(percentage: number): number {
  return this.price * (1 - percentage / 100);
}

applyBulkDiscount(quantity: number): number {
  const totalPrice = this.price * quantity;

if (quantity >= 10) {
  return totalPrice * 0.85;
}

return totalPrice;


}


}
