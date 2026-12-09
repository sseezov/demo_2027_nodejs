import { products } from "../__fixtures__/products";
import buildTableItem from "./dom-builders/buildTableItem";

const table = document.querySelector('.table');
table.innerHTML = products.map((product) => buildTableItem(product)).join('')

console.log(products);