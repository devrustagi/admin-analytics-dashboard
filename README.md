# Admin Analytics Dashboard

A responsive, frontend-only admin dashboard built with React, designed to monitor business metrics and manage customer, order, and product data through a modern dark SaaS interface.

## Project Overview

Admin Analytics Dashboard provides a centralized interface for reviewing business statistics, managing demo data, and analyzing revenue performance. It includes six sections: Overview, Customers, Orders, Products, Analytics, and Settings.

The application uses React Context API for shared state management and browser LocalStorage for supported data persistence. It does not require a backend service to explore its demo functionality.

## Live Demo

🚀 [View Live Admin Analytics Dashboard](https://admin-analytics-dashboard-alpha.vercel.app)

## Highlights

- **Six-page dashboard:** Overview, Customers, Orders, Products, Analytics, and Settings.
- **Shared state management:** React Context API keeps customer, order, and product data consistent across pages.
- **Local data persistence:** LocalStorage preserves supported dashboard data and settings across browser refreshes.
- **Product management:** Add, edit, and delete products with category, product status, and stock status filters.
- **Interactive analytics:** Monthly, quarterly, and yearly reporting with revenue metrics, charts, and product rankings.
- **Revenue calculation rules:** Revenue includes paid, non-cancelled demo orders.
- **CSV export:** Export analytics reports for further use.
- **Responsive design:** Optimized layouts for desktop, tablet, and mobile screens.
- **Reusable UI components:** Shared navigation, statistic cards, and dashboard layout components.

## Screenshots

### Overview
![Overview](./project-images/overview.png)

### Customers
![Customers](./project-images/customers.png)

### Orders
![Orders](./project-images/orders.png)

### Products
![Products](./project-images/products.png)

### Analytics
![Analytics](./project-images/analytics.png)

### Settings
![Settings](./project-images/settings.png)

## Features

### Overview
- Business statistics and summary cards.
- Revenue and order charts.
- Recent activity and recent orders.
- Navigation to detailed sections.

### Customers
- Customer listing and summary metrics.
- Search and status filters.
- Customer detail dialogs.

### Orders
- Order listing and status filters.
- Search functionality.
- Order detail dialogs.
- Cancelled order status filtering.

### Products
- Add, edit, and delete products.
- Category filtering.
- Product status filtering (Active and Inactive).
- Stock status filtering (In Stock, Low Stock, and Out of Stock).
- Product inventory metrics.
- Data persistence through LocalStorage.

### Analytics
- Monthly, quarterly, and yearly reporting.
- Revenue and order metrics.
- Average Order Value (AOV).
- Category revenue and top product rankings.
- CSV report export.
- Revenue calculated using paid, non-cancelled orders.

### Settings
- Profile preferences.
- Notification settings.
- Security section with demo password validation.
- Appearance preferences.
- Settings persistence through LocalStorage.

### General
- Responsive desktop, tablet, and mobile layouts.
- Shared dashboard navigation.
- Reusable React components.
- Error boundary for application-level rendering errors.

## Technologies Used

- **React** – Component-based user interface.
- **JavaScript (ES Modules)** – Application logic.
- **Tailwind CSS** – Styling and responsive layouts.
- **React Router DOM** – Client-side routing.
- **React Context API** – Shared state management.
- **LocalStorage** – Browser-side data persistence.
- **Recharts** – Charts and data visualization.
- **Lucide React** – Interface icons.
- **Vite** – Development server and production build.
- **ESLint** – Code linting.

## Installation and Setup

Clone the repository using its Git URL:

```bash
git clone <repository-url>
cd <repository-directory>
```

Replace the placeholders with your actual GitHub repository URL and cloned folder name when the repository is available.

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will display the local development address in the terminal.

## Build and Lint

Create a production build:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── ErrorBoundary.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── StatCard.jsx
├── context/
│   ├── DashboardData.js
│   ├── DashboardDataContext.jsx
│   └── useDashboardData.js
├── layouts/
│   └── DashboardLayout.jsx
├── pages/
│   ├── Analytics.jsx
│   ├── Customers.jsx
│   ├── Orders.jsx
│   ├── Overview.jsx
│   ├── Products.jsx
│   └── Settings.jsx
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Data and Demo Limitations

This project is a frontend-only demo that uses sample data and browser LocalStorage for supported dashboard data and settings.

- No backend or database is connected.
- No real authentication or server-side authorization is implemented.
- Password validation and security-related screens are demonstration features only.
- Settings do not update an actual user account or external service.
- Stored data is local to the browser and is not shared across devices.
- Clearing browser storage may remove locally saved demo data.

## Future Improvements

- Integrate a backend API and database for shared, persistent business data.
- Implement real authentication and server-side authorization.
- Add user roles and permission management.
- Add automated tests for important application functionality.
- Expand analytics and reporting capabilities.

## License

No license has been selected for this project yet.