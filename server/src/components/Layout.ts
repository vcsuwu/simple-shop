import type { Component } from "../types/component.js"
export type LayoutArgs = {
  content: Component<any> | string
  title: string,
  isAuthenticated: boolean,
}
type LayoutComponent = Component<LayoutArgs>

import { Navbar } from './Navbar.js'

const Layout: LayoutComponent = (opts) => {
  if (typeof(opts) === "undefined") {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Placeholder</title>
      <link href="/styles.css" rel="stylesheet">
      </head>
      <body>
      <main>
        Placeholder
      </main>
      </body>
      </html>
    `
  }
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${opts.title}</title>
    <link href="/assets/styles.css" rel="stylesheet">
    <script src="/scripts/index.js" type="module"></script>
  </head>
  <body>
  ${Navbar(opts)}
  <main>
    ${opts.content}
    <button class="mobile mobile-nav" id="navbtn"> TOG </button>
  </main>
  </body>
  </html>
  `
}

export {
  Layout
}
