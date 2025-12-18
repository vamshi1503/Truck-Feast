import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { MenuItem } from "@/data/menu";

export type OrderStatus = "pending" | "preparing" | "ready" | "completed";

export interface OrderItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
}

interface OrderContextType {
  orders: Order[];
  addOrder: (customerName: string, items: OrderItem[], total: number) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  getOrder: (orderId: string) => Order | undefined;
  activeOrders: Order[]; // Pending, preparing, ready
  pastOrders: Order[]; // Completed
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "1001",
      customerName: "Alice Walker",
      items: [
        {
          id: 1,
          name: "The Neon Smash",
          description: "Double smashed patty...",
          price: 12.99,
          category: "burgers",
          quantity: 2,
        },
        {
            id: 3,
            name: "Cyber Fries",
            description: "Crispy fries...",
            price: 8.99,
            category: "sides",
            quantity: 1,
        }
      ],
      total: 34.97,
      status: "preparing",
      createdAt: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
    },
    {
      id: "1002",
      customerName: "Bob Cyberpunk",
      items: [
        {
            id: 2,
            name: "Midnight Tacos",
            description: "Three corn tortillas...",
            price: 10.99,
            category: "tacos",
            quantity: 1,
        }
      ],
      total: 10.99,
      status: "pending",
      createdAt: new Date(Date.now() - 1000 * 60 * 5), // 5 mins ago
    },
  ]);

  const addOrder = (customerName: string, items: OrderItem[], total: number) => {
    const newOrder: Order = {
      id: Math.floor(1000 + Math.random() * 9000).toString(),
      customerName,
      items,
      total,
      status: "pending",
      createdAt: new Date(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder.id;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const getOrder = (orderId: string) => {
    return orders.find((o) => o.id === orderId);
  };

  const activeOrders = orders.filter((o) => o.status !== "completed");
  const pastOrders = orders.filter((o) => o.status === "completed");

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        getOrder,
        activeOrders,
        pastOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
}
