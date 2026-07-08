export interface Statistic {
  id: number;
  title: string;
  value: string;
  percentage: string;
  icon: "orders" | "earnings" | "profits";
  color: string;
}

export const Statistics: Statistic[] = [
  {
    id: 1,
    title: "Total Orders",
    value: "1,245",
    percentage: "+12.5%",
    icon: "orders",
    color: "#4F46E5",
  },
  {
    id: 2,
    title: "Revenue",
    value: "$52,640",
    percentage: "+8.2%",
    icon: "earnings",
    color: "#10B981",
  },
  {
    id: 3,
    title: "Profit",
    value: "$18,340",
    percentage: "+6.7%",
    icon: "profits",
    color: "#F59E0B",
  },
];