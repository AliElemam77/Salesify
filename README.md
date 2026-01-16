# Salesify

Salesify is a comprehensive travel management dashboard application designed to streamline the operations of travel agencies. It features a robust role-based access control system, allowing Admins and Users to manage travel packages, tours, locations, and more efficiently.

## 🚀 Features

### 🔐 Authentication & Security

- **Secure Login:** Dedicated login portals for Admins and Users.
- **Role-Based Access Control (RBAC):** Granular permissions for Super Admins, Admins, and Users.
- **OTP Verification:** Enhanced security with One-Time Password verification.
- **Password Management:** Forgot and Reset Password functionality.

### 🛠 Admin Dashboard

- **Dashboard Overview:** A central hub for monitoring key metrics.
- **User Management:** Control and manage user accounts and permissions.
- **Company Management:** Super Admins can create and manage companies.
- **Notifications:** Real-time notifications system.

### 🌍 Travel Management

- **Packages:** Create, view, and manage detailed travel packages.
- **Tours:** Organize and list tours with rich details.
- **Locations:** Manage a database of Countries and Cities.
- **Services:** Define and manage various travel services.
- **City Notes:** Add specific notes and information for different cities.

### 👤 User Features

- **Package Creation:** Streamlined flow for users to create their own packages.
- **Preview Mode:** Preview packages before finalizing.

## 💻 Tech Stack

- **Framework:** [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [TailwindCSS](https://tailwindcss.com/)
- **State Management:** [Zustand](https://github.com/pmndrs/zustand)
- **Data Fetching:** [React Query (TanStack Query)](https://tanstack.com/query/latest)
- **Routing:** [React Router DOM](https://reactrouter.com/)
- **Forms:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Rich Text Editor:** [Tiptap](https://tiptap.dev/)
- **PDF Generation:** jsPDF, html2canvas
- **Internationalization:** i18next

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd Salesify-main
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5000` (or the port shown in your terminal).

### Building for Production

Build the application for production:

```bash
npm run build
```

### Linting

Run the linter to check for code quality issues:

```bash
npm run lint
```
