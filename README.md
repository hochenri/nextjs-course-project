# 🚀 Next.js Crash Course: Full-Stack TaskFlow App

Welcome to the official source code repository for **[TutoriaLibre Next.js Course](https://tutorialibre.com/courses/programming-frameworks/nextjs/)**. This project is an (almost) production-ready Task Management application built from the ground up to demonstrate the power of the Next.js App Router.

👉 **[Start the Full Course Here – Master Next.js in 6 Modules](https://tutorialibre.com/courses/programming-frameworks/nextjs/)**

---

## 📖 About the Project

This repository isn't just a "To-Do" list; it’s a comprehensive deep-dive into the **Next.js ecosystem**. Throughout the course, we transition from basic file-based routing to advanced concepts like **Server Actions**, **Optimistic UI**, and **Hybrid Rendering Strategies (SSR/SSG)**.

### Key Technical Stack

- **Framework**: Next.js (Latest App Router)
- **Styling**: Tailwind CSS & CSS Modules
- **State**: React Hooks & Server-Side State Revalidation
- **Pseudo-Database**: Integrated via Server Actions (Module 6)

---

## 🎓 Course Curriculum & Repository Structure

This project contains the whole code for the final project that you will build throughout the course. You can run and test it on your local machine by cloning this repository.

The project curriculum is the following:

### [Module 1: Getting Started](https://tutorialibre.com/courses/programming-frameworks/nextjs/getting-started/)

- **Project Setup**: Initializing with `create-next-app` and TypeScript.
- **Basic Layouts**: Understanding the root layout and the `page.tsx` convention.

### [Module 2: The Power of Routing](https://tutorialibre.com/courses/programming-frameworks/nextjs/basic-routing/)

- **File-System Routing**: Mastering the `app/` directory.
- **Nested Routes**: Creating complex UI hierarchies with shared layouts.
- **Dynamic Routes**: Handling variable data with `[id]` segments.
- **Fast Navigation**: Using the `<Link>` component for zero-refresh transitions.

### [Module 3: Modern Styling Techniques](https://tutorialibre.com/courses/programming-frameworks/nextjs/styling/)

- **Tailwind CSS**: Rapid UI development with utility classes.
- **CSS Modules**: Localized styling for component-level isolation.
- **Global Design**: Implementing a consistent theme across the application.

### [Module 4: Interactivity & Client Logic](https://tutorialibre.com/courses/programming-frameworks/nextjs/data-fetching-rendering/)

- **Client Components**: When and why to use the `'use client'` directive.
- **State Management**: Handling local UI state with `useState` and `useEffect`.
- **Form Basics**: Building controlled components and handling user input.

### [Module 5: Server-Side Mastery (SSR & SSG)](https://tutorialibre.com/courses/programming-frameworks/nextjs/ssr-ssg/)

- **Data Fetching**: fetching data securely on the server to protect API keys.
- **SSR (Server-Side Rendering)**: Generating dynamic content on every request.
- **SSG (Static Site Generation)**: Pre-rendering pages for lightning-fast performance.

### [Module 6: Full-Stack Mutations with Server Actions](https://tutorialibre.com/courses/programming-frameworks/nextjs/crud-server-actions/)

- **Introduction to Server Actions**: Eliminating the need for manual API routes.
- **CRUD Operations**: Implementing Create, Read, Update, and Delete for tasks.
- **Cache Revalidation**: Using `revalidatePath` to keep the UI in sync with the database.

---

## 🛠️ Installation & Setup

1. **Clone the repo**:

```bash
git clone https://github.com/hochenri/nextjs-course-project.git

```

2. **Install dependencies**:

```bash
npm install

```

3. **Run Development Server**:

```bash
npm run dev

```

4. **Open the app**: Navigate to `http://localhost:3000`.

---

## 🌟 Why Take This Course?

Most tutorials show you _what_ to type. This course teaches you _how to think_ in Next.js. We focus on:

- **Performance**: Minimizing client-side JavaScript.
- **Security**: Keeping sensitive logic on the server.
- **Scalability**: Proper project structure for large-scale apps.

**Ready to become a Senior Next.js Developer?**
**[Start Learning Now →](https://tutorialibre.com/courses/programming-frameworks/nextjs/)**

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/hochenri/nextjs-course-project/blob/main/LICENSE) file for details.
