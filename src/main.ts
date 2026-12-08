
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { sortByPrice, sortByName } from "./utils/productSorter.js";


const laptop = new PhysicalProduct("LAP001", "Laptop", 500, 2.5);
console.log("Laptop Price After 20% Discount: $" + laptop.applyDiscount(20));


const ebook = new DigitalProduct("EBK001", "TypeScript E-book", 25, 15.5);

const products = [laptop, ebook];

console.log("Products Sorted by Price:");

for (const product of sortByPrice(products)) {
  console.log(`${product.name}: $${product.price}`);

}

console.log("Products Sorted by Name:");

for (const product of sortByName(products)) {
  console.log(`${product.name}: $${product.price}`);
}


for (const product of products) {
  console.log(product.displayDetails());
  console.log(`Final Price: $${calculateTax(product).toFixed(2)}`);
}

console.log("Laptop Weight:", laptop.formattedWeight);
console.log("E-book File Size:", ebook.formattedFileSize);
console.log("Total for 10 Laptops with Bulk Discount: $" + laptop.applyBulkDiscount(10));





