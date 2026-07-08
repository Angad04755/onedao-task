import { type LucideIcon } from "lucide-react";
import Card from "../../ui/Card";

interface StatCardProps {
  title: string;
  value: string;
  percentage: string;
  color: string;
  Icon: LucideIcon;
}

const StatCard = ({
  title,
  value,
  percentage,
  color,
  Icon,
}: StatCardProps) => {
  return (
    <Card className="p-6">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-gray-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

          <span
            className="inline-block mt-4 text-sm font-semibold"
            style={{ color }}
          >
            {percentage}
          </span>

        </div>

        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{
            backgroundColor: `${color}20`,
          }}
        >
          <Icon
            size={28}
            color={color}
          />
        </div>

      </div>

    </Card>
  );
};

export default StatCard;