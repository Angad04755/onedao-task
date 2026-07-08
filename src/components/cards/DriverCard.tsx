import { Phone, Truck } from "lucide-react";
import Card from "../../ui/Card";

interface DriverCardProps {
  id: number;
  name: string;
  avatar: string;
  deliveries: number;
  earnings: string;
  phone: string;
  rating: number;
}

const DriverCard = ({
  name,
  avatar,
  deliveries,
  earnings,
  phone,
  rating,
}: DriverCardProps) => {
  return (
    <Card className="p-4 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="h-14 w-14 rounded-full object-cover border-2 border-indigo-100"
        />

        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{name}</h3>

          <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
            <Truck size={14} />
            <span>{deliveries} Deliveries</span>
          </div>
        </div>

        <div className="rounded-lg bg-indigo-50 px-3 py-1">
          <span className="font-semibold text-indigo-600">
            ⭐ {rating}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-500">Monthly Earnings</p>

          <h4 className="text-lg font-bold text-gray-900">
            {earnings}
          </h4>
        </div>

        <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium transition hover:bg-gray-100">
          <Phone size={15} />
          Call
        </button>
      </div>

      <div className="mt-4 border-t pt-3">
        <p className="text-sm text-gray-500">{phone}</p>
      </div>
    </Card>
  );
};

export default DriverCard;