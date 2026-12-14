import { useEffect, useState } from "react";
import { DashboardDataContext } from "./DashboardData";

// Initial customer data
const initialCustomers = [
  { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", phone: "+91 9876543210", orders: 12, spent: "$2,450", status: "Active", joined: "Jan 12, 2026" },
  { id: 2, name: "Aman Verma", email: "aman@gmail.com", phone: "+91 9876543211", orders: 5, spent: "$850", status: "Active", joined: "Feb 05, 2026" },
  { id: 3, name: "Priya Singh", email: "priya@gmail.com", phone: "+91 9876543212", orders: 0, spent: "$0", status: "Inactive", joined: "Mar 18, 2026" },
  { id: 4, name: "Neha Gupta", email: "neha@gmail.com", phone: "+91 9876543213", orders: 18, spent: "$3,200", status: "Active", joined: "Apr 10, 2026" },
  { id: 5, name: "Arjun Mehta", email: "arjun@gmail.com", phone: "+91 9876543214", orders: 2, spent: "$150", status: "Inactive", joined: "May 22, 2026" },
  { id: 6, name: "Ananya Roy", email: "ananya@gmail.com", phone: "+91 9876543215", orders: 9, spent: "$1,750", status: "Active", joined: "Jun 14, 2026" },
];

// Initial product data
const initialProducts = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2500, stock: 45, status: "Active" },
  { id: 2, name: "Smart Watch", category: "Accessories", price: 5000, stock: 28, status: "Active" },
  { id: 3, name: "Gaming Mouse", category: "Electronics", price: 1500, stock: 8, status: "Active" },
  { id: 4, name: "Mechanical Keyboard", category: "Accessories", price: 3500, stock: 0, status: "Inactive" },
  { id: 5, name: "Bluetooth Speaker", category: "Electronics", price: 2200, stock: 32, status: "Active" },
  { id: 6, name: "Laptop Stand", category: "Accessories", price: 1200, stock: 15, status: "Active" },
];

// Initial order data
const initialOrders = [
  { id: "#ORD001", customer: "Rahul Sharma", product: "Laptop", date: "Dec 01, 2026", amount: "$1,200", status: "Completed", payment: "Paid" },
  { id: "#ORD002", customer: "Aman Verma", product: "Headphones", date: "Dec 02, 2026", amount: "$150", status: "Pending", payment: "Unpaid" },
  { id: "#ORD003", customer: "Priya Singh", product: "Keyboard", date: "Dec 02, 2026", amount: "$90", status: "Processing", payment: "Paid" },
  { id: "#ORD004", customer: "Neha Gupta", product: "Monitor", date: "Dec 03, 2026", amount: "$350", status: "Completed", payment: "Paid" },
  { id: "#ORD005", customer: "Arjun Mehta", product: "Mouse", date: "Dec 03, 2026", amount: "$45", status: "Pending", payment: "Unpaid" },
];

// Check whether saved data is an array of valid records
function isValidArray(data, requiredFields) {
  return (
    Array.isArray(data) &&
    data.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        requiredFields.every(
          (field) =>
            item[field] !== undefined &&
            item[field] !== null &&
            item[field] !== ""
        )
    )
  );
}

// Validate customer data
function isValidCustomers(data) {
  return (
    isValidArray(data, ["id", "name", "email"]) &&
    data.every(
      (customer) =>
        typeof customer.name === "string" &&
        typeof customer.email === "string"
    )
  );
}

// Validate product data
function isValidProducts(data) {
  return (
    isValidArray(data, ["id", "name", "category", "price", "stock"]) &&
    data.every(
      (product) =>
        typeof product.name === "string" &&
        typeof product.category === "string" &&
        Number.isFinite(Number(product.price)) &&
        Number.isFinite(Number(product.stock))
    )
  );
}

// Validate order data
function isValidOrders(data) {
  return (
    isValidArray(data, [
      "id",
      "customer",
      "product",
      "date",
      "amount",
      "status",
      "payment",
    ]) &&
    data.every(
      (order) =>
        typeof order.customer === "string" &&
        typeof order.product === "string" &&
        typeof order.status === "string"
    )
  );
}

// Safely load data from localStorage
function loadData(key, initialData, validator) {
  try {
    const savedData = localStorage.getItem(key);

    if (savedData === null) {
      return initialData;
    }

    const parsedData = JSON.parse(savedData);

    return validator(parsedData) ? parsedData : initialData;
  } catch (error) {
    console.error(`Unable to load ${key} from localStorage:`, error);
    return initialData;
  }
}

// Safely save data to localStorage
function saveData(key, data, setStorageErrors) {
  try {
    localStorage.setItem(key, JSON.stringify(data));

    setStorageErrors((previousErrors) => ({
      ...previousErrors,
      [key]: null,
    }));
  } catch (error) {
    console.error(`Unable to save ${key} to localStorage:`, error);

    setStorageErrors((previousErrors) => ({
      ...previousErrors,
      [key]: "Unable to save changes. Your browser storage may be unavailable or full.",
    }));
  }
}

export function DashboardDataProvider({ children }) {
  const [customers, setCustomers] = useState(() =>
    loadData("customers", initialCustomers, isValidCustomers)
  );

  const [products, setProducts] = useState(() =>
    loadData("products", initialProducts, isValidProducts)
  );

  const [orders, setOrders] = useState(() =>
    loadData("orders", initialOrders, isValidOrders)
  );

  const [storageErrors, setStorageErrors] = useState({
    customers: null,
    products: null,
    orders: null,
  });

  // Save customers whenever customer data changes
  useEffect(() => {
    saveData("customers", customers, setStorageErrors);
  }, [customers]);

  // Save products whenever product data changes
  useEffect(() => {
    saveData("products", products, setStorageErrors);
  }, [products]);

  // Save orders whenever order data changes
  useEffect(() => {
    saveData("orders", orders, setStorageErrors);
  }, [orders]);

  return (
    <DashboardDataContext.Provider
      value={{
        customers,
        setCustomers,
        products,
        setProducts,
        orders,
        setOrders,
        storageErrors,
      }}
    >
      {children}
    </DashboardDataContext.Provider>
  );
}
