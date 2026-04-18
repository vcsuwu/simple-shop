import * as db from "./db.js";

type Product = {
  id: number,
  name: string,
  price: number,
  desc: string,
  seller: number,
}

async function getProducts(): Promise<Product[]> {
  const res = await db.query("SELECT * FROM products");
  return res.rows;
};

async function addProduct(obj: Product) {
  const res = await db.query("INSERT INTO products(name,price,description,seller) VALUES($1,$2,$3,$4)", [obj.name, obj.price, obj.desc, obj.seller]);
  return res;
};

export {
  getProducts,
  addProduct
}
