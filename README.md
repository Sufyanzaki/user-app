# 🚀 Vite + React 19 + Ant Design 5 + Tailwind CSS 4 + AG Grid Admin Panel

- Make sure to run the graphql server with npm run serve , then start the react server at npm run dev

A modern full-stack-ready admin dashboard built with the latest tech stack:
- Vite for blazing-fast dev environment
- React 19
- Ant Design v5 with full dark mode support
- Tailwind CSS v4
- AG Grid v34 (Quartz Themes)
- Apollo Client + GraphQL Mock Server
- Zustand + Zod + React Hook Form

---

## 📦 Tech Stack

| Library             | Version      | Description                                   |
|---------------------|--------------|-----------------------------------------------|
| **React**           | 19.1.0       | Latest stable React with concurrent rendering |
| **Vite**            | 7.0.4        | Next-gen frontend tooling                     |
| **Ant Design**      | 5.26.7       | Enterprise UI components                     |
| **Tailwind CSS**    | 4.1.11       | Utility-first styling (with dark mode)        |
| **AG Grid**         | 34.1.0       | Quartz & Quartz Dark themes, Enterprise ready |
| **Apollo Client**   | 3.13.9       | GraphQL Client                                 |
| **GraphQL Server**  | 3.2.1        | Local JSON GraphQL mock backend               |
| **React Hook Form** | 7.62.0       | Forms + Zod validation                        |
| **Zustand**         | 5.0.7        | Global state management                       |
| **Zod**             | 4.0.14       | Schema validation                             |

---

## 📁 Folder Structure (Simplified)

src/
├── app/
│ ├── App.tsx # Theme-aware App shell
│ └── providers/
│ └── theme.tsx # Theme context (light/dark toggle)
├── entities/user/
│ └── hooks/ # GraphQL hooks for user operations
├── pages/users/
│ ├── users-view.tsx # Main users page with AG Grid table
│ └── modals/FormModal.tsx# Form for creating/editing users
├── shared/
│ └── config/ag-grid.config.ts
├── index.css # TailwindCSS base styles
├── main.tsx # Entry point (Apollo + Router + App)

yaml
Copy
Edit

---

## 🧠 Key Features

- ✅ Fully responsive layout
- 🌙 Light/Dark mode toggle (affects Tailwind & Ant Design)
- 🔎 AG Grid Quartz themes with filtering, sorting, and pagination
- ➕ Create, Edit, Delete user functionality
- ⚡ Mocked GraphQL API with `json-graphql-server`
- ✨ Form validation via `React Hook Form + Zod`

---

## 🛠️ Scripts

| Command          | Description                          |
|------------------|--------------------------------------|
| `npm run dev`    | Start Vite development server        |
| `npm run build`  | Build project using `tsc` + `vite`   |
| `npm run preview`| Preview production build             |
| `npm run lint`   | Run ESLint on the codebase           |
| `npm run serve`  | Launch mock GraphQL server           |

---

## 🌗 Theme Integration

- Ant Design is themed via `ConfigProvider`