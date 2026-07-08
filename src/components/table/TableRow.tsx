import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

interface Order {
  id: string;
  customer: string;
  customerAvatar: string;
  driver: string;
  amount: string;
  status: "Delivered" | "Pending" | "Cancelled";
}

interface TableRowProps {
  order: Order;
}

const statusClasses = {
  Delivered:
    "bg-emerald-100 text-emerald-700",

  Pending:
    "bg-yellow-100 text-yellow-700",

  Cancelled:
    "bg-red-100 text-red-700",
};

const TableRow = ({ order }: TableRowProps) => {
  return (
    <tr className="border-b last:border-none hover:bg-gray-50 transition-colors">

      {/* Order ID */}

      <td className="px-6 py-5 font-semibold text-gray-800">
        #{order.id}
      </td>

      {/* Customer */}

      <td className="px-6 py-5">

        <div className="flex items-center gap-3">

          <img
            src={order.customerAvatar}
            alt={order.customer}
            className="w-11 h-11 rounded-full object-cover"
          />

          <div>

            <p className="font-semibold text-gray-900">
              {order.customer}
            </p>

            <p className="text-sm text-gray-500">
              Customer
            </p>

          </div>

        </div>

      </td>

      {/* Driver */}

      <td className="px-6 py-5 text-gray-700">
        {order.driver}
      </td>

      {/* Amount */}

      <td className="px-6 py-5 font-semibold">
        {order.amount}
      </td>

      {/* Status */}

      <td className="px-6 py-5">

        <span
          className={`rounded-full px-4 py-1 text-xs font-semibold ${statusClasses[order.status]}`}
        >
          {order.status}
        </span>

      </td>

      {/* Actions */}

      <td className="px-6 py-5">

        <div className="flex items-center justify-center gap-2">

          <button
            className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
            title="View"
          >
            <Eye size={18} />
          </button>

          <button
            className="rounded-lg bg-yellow-50 p-2 text-yellow-600 transition hover:bg-yellow-100"
            title="Edit"
          >
            <Pencil size={18} />
          </button>

          <button
            className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
            title="Delete"
          >
            <Trash2 size={18} />
          </button>

        </div>

      </td>

    </tr>
  );
};

export default TableRow;