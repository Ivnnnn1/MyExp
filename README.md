```markdown
# 💸 Expense Tracker - MCO 1 Group 4

A simple, intuitive mobile application built with **React Native** and **Expo** to help users manage their daily finances. Track your income and expenses, categorize your spending, and visualize your net worth effortlessly.

---

## ✨ Features
- **Dashboard Overview:** View your total Net Worth and a 30-day financial trend percentage.
- **Transactions Management:** Add new income or expense entries with amounts, dates, descriptions, and categories.
- **Dynamic Categories:** Choose from predefined expense and income categories, each with its own custom icon and color.
- **Transaction History:** View all past transactions with the ability to filter by *All*, *Income*, or *Expense*.
- **Delete Transactions:** Long-press any transaction in the History tab to delete it.
- **Offline Persistence:** All data is saved locally on the device using `AsyncStorage`, meaning it works without an internet connection and survives app restarts.
- **Smart UX:** Auto-advancing date inputs, clear form validation, and a friendly "About" screen.

---

## 🛠️ Tech Stack
- **Framework:** React Native (Expo)
- **Routing:** Expo Router (File-based routing)
- **Language:** TypeScript
- **Storage:** `@react-native-async-storage/async-storage`
- **Icons:** `@expo/vector-icons` (Ionicons)

---

## 📂 Folder Structure
```text
src/
 ┣ app/
 ┃ ┣ (tabs)/
 ┃ ┃ ┣ _layout.tsx      # Bottom Tab Navigation setup
 ┃ ┃ ┣ Home.tsx         # Dashboard screen
 ┃ ┃ ┣ Transaction.tsx  # Add transaction form
 ┃ ┃ ┣ History.tsx      # Transaction list and filters
 ┃ ┃ ┗ About.tsx        # App info and developers
 ┃ ┣ _layout.tsx        # Root Stack layout & Context Provider
 ┃ ┗ index.tsx          # App entry point (redirects to tabs)
 ┣ constant/
 ┃ ┗ categories.ts      # Shared category data (keys, icons, colors)
 ┣ context/
 ┃ ┗ TransactionContext.tsx # Global state & AsyncStorage logic
 ┗ styles/
   ┗ globalTheme.ts     # Centralized colors, spacing, and styles
```

---

## 🧠 How the Code Works

### 1. Navigation & Routing (`app/` directory)
*   **`_layout.tsx` (Root):** Wraps the entire app in the `TransactionProvider` so that transaction data is accessible anywhere. It uses a `<Stack>` navigator to switch between the index and the main tabs.
*   **`index.tsx`:** Acts as the initial entry point. It uses `<Redirect href="/(tabs)/About" />` to instantly send the user into the main app interface, landing on the About tab.
*   **`(tabs)/_layout.tsx`:** Configures the bottom navigation bar using `Tabs` from Expo Router. It applies the active/inactive colors from our theme and assigns custom `Ionicons` to each tab (Home, Transaction, History, About). 

### 2. Global State Management (`context/TransactionContext.tsx`)
This is the "brain" of the app. 
*   **State:** It holds the `transactions` array and a `loading` boolean.
*   **`AsyncStorage`:** On app load (`useEffect`), it fetches saved data. Whenever data changes (`persist`), it saves the updated array back to the device.
*   **CRUD Operations:** Exposes `addTransaction` (generates a unique ID and sorts by date) and `deleteTransaction`. 
*   **Derived Data:** Automatically calculates `totalIncome`, `totalExpense`, and `netWorth` on every render, so screens don't have to.

### 3. Design System (`styles/globalTheme.ts`)
*   **`globalTheme`:** Holds our core color palette (primary indigo, success green, danger red, etc.) and standard spacing values (xs, s, m, l, xl).
*   **`globalStyles`:** A massive `StyleSheet` containing every style used in the app. Grouped by screen/component (e.g., Home Screen, Transaction Screen). It also includes the highly customized, tall input boxes for Amount, Description, and Date.

### 4. Shared Constants (`constant/categories.ts`)
*   Instead of hardcoding categories inside screens, we define them here. 
*   Each category has a `key` (used in storage), a `label` (display name), an `icon` (Ionicons string), and a `color` (hex code).
*   It exports `EXPENSE_CATEGORIES` and `INCOME_CATEGORIES`.
*   It also generates a `Map` called `CATEGORY_BY_KEY` for fast lookups (used heavily in Home and History to find the right icon/color for a transaction).

### 5. Screens Breakdown
*   **`About.tsx`:** The landing screen. Displays a brief introduction to the app and a mapped list of the developers.
*   **`Home.tsx`:** The main dashboard. 
    *   Calculates the 30-day percentage change of the user's net worth using `Date.now()`.
    *   Displays a recent list (max 5 items) of transactions with colors based on the category.
    *   Includes an empty state if no transactions exist yet.
*   **`Transaction.tsx`:** The form to add data.
    *   Uses a custom toggle for **Expense vs. Income**.
    *   **Amount:** Sanitizes input to only allow numbers and a single decimal point.
    *   **Categories:** Splits the active category array into two columns for a clean grid layout. Selected items highlight in the primary color.
    *   **Date:** Features three inputs (Day, Month, Year). When the user types 2 digits in Day or Month, it auto-advances focus to the next box using `useRef`.
    *   **Validation:** Alerts the user if the amount is 0, no category is selected, or the date is invalid (e.g., Month 13).
*   **`History.tsx`:** The full log.
    *   Calculates the total income and expense at the top.
    *   Includes filter pills (All, Expense, Income) that show the count of items in each.
    *   Uses `<ScrollView keyboardShouldPersistTaps="handled">` to ensure taps register correctly even if a keyboard was recently open.
    *   Long-pressing a transaction triggers an `Alert` to confirm deletion.

---

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

3. **Open the app:**
   - Press `a` to open in an Android Emulator.
   - Press `i` to open in an iOS Simulator.
   - Scan the QR code with the **Expo Go** app on your physical device.

--- 
*Created for MCO 2 Group 4.*
```