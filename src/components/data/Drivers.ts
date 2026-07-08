export interface Driver {
  id: number;
  name: string;
  avatar: string;
  deliveries: number;
  earnings: string;
  phone: string;
  rating: number;
}

export const Drivers: Driver[] = [
  {
    id: 1,
    name: "John Carter",
    avatar: "https://i.pravatar.cc/150?img=12",
    deliveries: 245,
    earnings: "$3,420",
    phone: "+1 (555) 123-4567",
    rating: 4.9,
  },
  {
    id: 2,
    name: "Emma Watson",
    avatar: "https://i.pravatar.cc/150?img=32",
    deliveries: 228,
    earnings: "$3,180",
    phone: "+1 (555) 987-6543",
    rating: 4.8,
  },
  {
    id: 3,
    name: "David Miller",
    avatar: "https://i.pravatar.cc/150?img=18",
    deliveries: 210,
    earnings: "$2,940",
    phone: "+1 (555) 765-1234",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Sophia Brown",
    avatar: "https://i.pravatar.cc/150?img=24",
    deliveries: 198,
    earnings: "$2,760",
    phone: "+1 (555) 444-9876",
    rating: 4.6,
  },
];