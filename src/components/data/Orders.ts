export type OrderStatus =
  | "Delivered"
  | "Pending"
  | "Cancelled";

export interface Order {
  id: string;
  customer: string;
  customerAvatar: string;
  driver: string;
  amount: string;
  status: OrderStatus;
}

export const Orders: Order[] = [
  {
    id: "1001",
    customer: "John Doe",
    customerAvatar: "https://i.pravatar.cc/150?img=11",
    driver: "John Carter",
    amount: "$240",
    status: "Delivered",
  },
  {
    id: "1002",
    customer: "Emma Wilson",
    customerAvatar: "https://i.pravatar.cc/150?img=21",
    driver: "David Miller",
    amount: "$315",
    status: "Pending",
  },
  {
    id: "1003",
    customer: "Michael Scott",
    customerAvatar: "https://i.pravatar.cc/150?img=30",
    driver: "Emma Watson",
    amount: "$185",
    status: "Delivered",
  },
  {
    id: "1004",
    customer: "Sophia Lee",
    customerAvatar: "https://i.pravatar.cc/150?img=48",
    driver: "Sophia Brown",
    amount: "$420",
    status: "Cancelled",
  },
  {
    id: "1005",
    customer: "James Anderson",
    customerAvatar: "https://i.pravatar.cc/150?img=52",
    driver: "John Carter",
    amount: "$275",
    status: "Pending",
  },
  {
    id: "1006",
    customer: "Olivia Smith",
    customerAvatar: "https://i.pravatar.cc/150?img=44",
    driver: "Emma Watson",
    amount: "$510",
    status: "Delivered",
  },
];