# Finance Dashboard Pro

A premium, modern finance management dashboard built with React and Tailwind CSS v4. This application features a sleek dark-mode aesthetic with glassmorphism effects, dynamic animations, and a responsive grid layout.

## 🚀 Getting Started

### Prerequisites
- Node.js (v20 or higher recommended)
- npm

### Installation
1.  **Clone the repository**:
    ```bash
    git clone <https://github.com/vedantghate18/Finance-dashboard>
    cd finance-dashboard
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the development server**:
    ```bash
    npm run dev
    ```
4.  **Open in browser**:
    Navigate to `http://localhost:5173` (or the port shown in your terminal).

---

## 🛠️ Tech Stack & Approach

### Core Technologies
- **React**: Modern functional components and hooks for building the UI.
- **Tailwind CSS v4**: Utilized for its high-performance compilation and cutting-edge utility-first styling.
- **Zustand**: Fast, scalable, and lightweight state management for global data (transactions, user roles, etc.).
- **Framer Motion**: Smooth, high-performance animations for card entry, hovering, and page transitions.
- **Recharts**: Responsive chart components for data visualization (Area charts, Pie charts, Bar charts).
- **Lucide React**: A consistent and beautiful iconography set.
- **Vite**: Ultra-fast build tool and development server.

### Design Principles
- **Glassmorphism**: Using `backdrop-blur` and translucent borders to create a premium, layered feel.
- **Resilient Layouts**: Integrated inline CSS padding for critical components to ensure layout stability against various CSS compilation environments.
- **Responsive Grid**: Adapts seamlessly from mobile devices (`grid-cols-1`) to large desktop screens (`xl:grid-cols-4`).

---

## ✨ Key Features

### 1. Unified Dashboard
- **Stat Cards**: Real-time overview of Total Balance, Monthly Income, Monthly Expenses, and Active Subscriptions.
- **Balance Chart**: Area chart showing net worth progression over time.
- **AI Insights**: Intelligent spending alerts and savings recommendations based on recent activity.
- **Recent Transactions**: Quick view of latest financial movements with category-specific icons.

### 2. Transaction Management
- **Smart Filtering**: Filter by type (Income/Expense) or search by vendor/category.
- **Admin Controls**: Role-based access allows administrators to delete or manage transactions directly.
- **Responsive Table**: Horizontal scrolling for mobile with full-width distribution for desktop.

### 3. Wallet & Card Management
- **Card Deck**: Visual representation of multiple credit/debit cards with balance and expiry.
- **Quick Transfer**: Instant transfer interface with recent contact shortcuts and account selection.
- **Activity Log**: Detailed history specific to wallet movements.

### 4. Advanced Analytics
- **Cashflow Projection**: Bar chart analysis of monthly income vs. expenditure.
- **Expense Distribution**: Pie chart breakdown of spending by category (Housing, Food, etc.).
- **AI Savings Engine**: Actionable feedback on how to reduce expenses and grow wealth.

### 5. Settings & Personalization
- **Profile Management**: Update personal info, avatar, and bio.
- **Security**: Password management and Two-Factor Authentication (2FA) toggles.
- **System Preferences**: Toggle Compact Mode, Animated Charts, and localized Date Formats.
- **Billing**: Manage subscription tiers and primary payment methods.

---

## 📁 Project Structure

- `src/components`: Reusable UI components (Dashboard, Wallet widgets, Layout containers).
- `src/pages`: Main application views (Dashboard, Analytics, Transactions, etc.).
- `src/store`: Zustand store for state management.
- `src/data`: Mock data and initial configurations for charts.
- `src/index.css`: Tailwind v4 configuration and global style overrides.
