import type { Component } from '../types/component.ts'

type NavArgs = {
  isAuthenticated: boolean,
}

const Navbar: Component<NavArgs> = (props) => {
  return `
    <header>
      <nav>
        <ul>
          <li><a href="/">Home page</a></li>
          <li><a href="/catalog">Catalog</a></li>
          ${props?.isAuthenticated? `
          <li><a href="/dashboard">Dashboard</a></li>
          <li><a href="/logout">Logout</a></li>
          `: `
          <li><a href="/login">Login</a></li>
          `}
        </ul>
      </nav>
    </header>
  ` 
}

export {
  Navbar
}
