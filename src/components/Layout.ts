import type { Component } from "../types/component.js"
export type LayoutArgs = {
  content: Component<any> | string
  title: string,
}
type LayoutComponent = Component<LayoutArgs>

const Layout: LayoutComponent = (opts) => {
  if (typeof(opts) === "undefined") {
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Placeholder</title>
      <link href="/public/styles.css" rel="stylesheet">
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
    <link href="/public/styles.css" rel="stylesheet">
  </head>
  <body>
  <main>
    ${opts.content}
  </main>
  </body>
  </html>
  `
}

export {
  Layout
}
