# SvelteKit 101 - Complete Tutorial Project

A comprehensive SvelteKit learning project that demonstrates all the core concepts and features covered in the official SvelteKit tutorial. This project serves as a practical guide for developers who want to learn SvelteKit from the ground up.

## 🚀 What You'll Learn

This project covers all essential SvelteKit concepts:

### Core Concepts

- **Routing**: File-based routing, dynamic routes, and catch-all routes
- **Loading Data**: Server-side and client-side data loading
- **Form Actions**: Progressive enhancement with form handling
- **Page Options**: Error handling, route parameters, and redirects
- **State Management**: Reactive state and props
- **API Routes**: Creating REST endpoints

### Advanced Features

- **Layouts**: Nested layouts and layout inheritance
- **Error Handling**: Custom error pages and error boundaries
- **Route Groups**: Organizing routes with grouping
- **Environment Variables**: Managing config and secrets
- **Cookies**: Server-side cookie management
- **Streaming & Progressive Enhancement**: Modern web patterns

## 📁 Project Structure

```
src/
├── routes/                    # File-based routing
│   ├── +page.svelte          # Home page
│   ├── +layout.svelte        # Root layout
│   ├── blog/                 # Blog section
│   │   ├── [slug]/          # Dynamic blog posts
│   │   └── data.js          # Blog data
│   ├── form/                 # Form handling demo
│   ├── api/                  # API endpoints
│   │   └── now/             # Time API example
│   ├── colors/              # Dynamic routes demo
│   │   ├── [color]/         # Color parameter
│   │   └── +layout.svelte   # Color picker layout
│   ├── route-group/         # Route organization
│   │   └── (authed)/        # Protected routes group
│   └── [...catchall]/       # Catch-all routes
├── lib/                      # Shared utilities
│   ├── server/              # Server-only code
│   │   └── todo-database.js # In-memory database
│   └── message.js           # Shared message
└── app.html                 # HTML template
```

## 🛠 Tech Stack

- **Framework**: SvelteKit 2.x
- **Language**: TypeScript + JavaScript
- **Styling**: TailwindCSS 4.x
- **Build Tool**: Vite 7.x
- **Code Quality**: ESLint + Prettier
- **Package Manager**: pnpm

## 🏗 Features Demonstrated

### 1. Routing System

- **File-based routing**: Automatic route generation
- **Dynamic parameters**: `[slug]`, `[color]`, `[id]`
- **Optional parameters**: `[[lang]]`
- **Catch-all routes**: `[...catchall]`
- **Route groups**: `(authed)` for organization

### 2. Data Loading

- **Server load functions**: `+page.server.ts`
- **Universal load functions**: `+page.ts`
- **Layout data**: Shared data across routes
- **Dependent loading**: Child routes accessing parent data

### 3. Form Handling

- **Progressive enhancement**: Forms work without JS
- **Form actions**: Server-side form processing
- **Validation**: Client and server-side validation
- **Error handling**: Form error states

### 4. API Routes

- **REST endpoints**: GET, POST, PUT, DELETE
- **JSON responses**: Structured API responses
- **Server-only code**: Database operations

### 5. State Management

- **Reactive variables**: `$state()` and `$derived()`
- **Props**: Component communication
- **Stores**: Global state management
- **Form state**: Form validation and submission

### 6. Error Handling

- **Custom error pages**: `+error.svelte`
- **Expected vs unexpected errors**: Different error types
- **Error boundaries**: Containing errors to specific routes

### 7. Advanced Patterns

- **Streaming**: Progressive page loading
- **Transitions**: Smooth page transitions
- **Invalidation**: Smart data revalidation
- **Cookies**: Session management

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd sveltekit-101
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📚 Learning Path

### Beginner (Start Here)

1. **Home Page** (`/`) - Basic routing and data loading
2. **About Page** (`/about`) - Static pages and layouts
3. **Blog** (`/blog`) - Dynamic routing and data fetching

### Intermediate

4. **Forms** (`/form`) - Form actions and validation
5. **Colors** (`/colors`) - Dynamic parameters and layouts
6. **API Routes** (`/api/now`) - Creating endpoints

### Advanced

7. **Route Groups** (`/route-group`) - Organization patterns
8. **Error Handling** (`/expected`, `/unexpected`) - Error boundaries
9. **Environment Variables** (`/env`) - Configuration management
10. **Complex Forms** (`/new-form`) - Advanced form patterns

## 🔍 Key Files to Study

### Essential Files

- `src/routes/+layout.svelte` - Root layout structure
- `src/routes/+page.server.ts` - Server-side data loading
- `src/routes/form/+page.server.ts` - Form action handling
- `src/lib/server/todo-database.js` - Server-side data management

### Advanced Examples

- `src/routes/blog/[slug]/+page.server.ts` - Dynamic route loading
- `src/routes/colors/+layout.svelte` - Nested layouts
- `src/routes/api/now/+server.ts` - API endpoint creation
- `src/routes/new-form/todo/+server.ts` - REST API patterns

## 🧪 Available Scripts

```bash
# Development
pnpm dev                 # Start dev server
pnpm dev --open         # Start dev server and open browser

# Building
pnpm build              # Build for production
pnpm preview            # Preview production build

# Code Quality
pnpm check              # Type checking
pnpm lint               # Lint code
pnpm format             # Format code

# Testing
pnpm check:watch        # Type checking in watch mode
```

## 📖 Documentation References

- [SvelteKit Documentation](https://svelte.dev/docs/kit)
- [Svelte 5 Tutorial](https://svelte-5-preview.vercel.app/tutorial)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

## 🤝 Contributing

This is a learning project! Feel free to:

- Add new examples
- Improve existing code
- Fix bugs or typos
- Enhance documentation

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built following the official [SvelteKit Tutorial](https://svelte.dev/tutorial/kit)
- Inspired by the SvelteKit community
- Uses modern web development best practices

---

**Happy learning! 🎉**

Start with the home page and work your way through each route to understand how SvelteKit works. Each page demonstrates different concepts, so take your time to understand the code and experiment with modifications.
