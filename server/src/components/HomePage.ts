import type { LayoutArgs } from "./Layout.js"
import type { Component } from "../types/component.js"
import { getProducts } from "../models/products.js"
import { Layout } from "./Layout.js"


const HomePage: Component<undefined> = async () => {
  const users = await getProducts()
  let data = ``
  users.forEach(element => data += `<li> Prod: ${element.name}: ${element.price}</li>`)
  let opts: LayoutArgs = {
    content: "Im so sorry :(",
    title: "hello"
  }
  return Layout(opts)
}

export {
  HomePage
}
