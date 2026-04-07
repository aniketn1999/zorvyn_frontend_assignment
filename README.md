# Zorvyn Finance Dashboard

A modern, responsive, and robust Finance Dashboard built specifically to deliver a fintech-like experience. This application empowers users to manage their financial summary, track transactions, switch roles, and gain insights on spending habits.

## 🚀 Overview

The Finance Dashboard allows users to quickly view their current financial standing, with beautifully animated charts for Balance Trends and Category-wise Expenditures. With built-in local persistence and a sleek Dark/Light mode engine, it brings a seamless user experience directly inside the browser.

## ✨ Features

- **Dashboard Summary**: Aggregate Total Balance, Income, and Expenses instantly.
- **Rich Interactive Charts**: Recharts-powered minimal, animated visualizations (Balance area chart & Expenses donut chart).
- **Transaction Manager**: 
    - Complete sort, search, and category/type filtering.
    - Role-based Actions (Admin role can add, edit, and delete transactions. Viewer role is read-only).
- **Smart Insights**: Automatically calculates top monthly expenses and spending trends compared to prior periods.
- **Dark Mode**: System preference-based or manual toggling with full palette transitions.
- **Data Persistence**: Transactions, filters, theme, and roles are sync'd locally using a custom `useLocalStorage` hook so no data is lost on reload.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: TypeScript (`types/index.ts` structure)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with a custom fintech color palette and utility plugins (`clsx`, `tailwind-merge`).
- **State Management**: React Context API (`FinanceContext.tsx`). No external state libraries (Zustand/Redux) are used, keeping the architectural overhead light and efficient.
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🏃 Setup Instructions

This project uses `npm` as the package manager.

1. **Clone the repository** (if external):
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Access the application**:
   Open `http://localhost:5173` in your browser.

## 📁 Source Code Structure

- `/src/components/UI` - Reusable primitives like Buttons, Cards, Modals.
- `/src/components/Dashboard` - The main dashboard aggregator.
- `/src/components/Transactions` - Table, form, and logic for transaction manipulation.
- `/src/components/Charts` - Data visualizations.
- `/src/context` - Application global state.
- `/src/data` - Pre-loaded mock transactions.
