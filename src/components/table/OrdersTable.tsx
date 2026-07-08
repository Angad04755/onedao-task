import { Search } from "lucide-react";
import Card from "../../ui/Card";
import { Orders }  from "../data/Orders";
import TableRow from "./TableRow";
import Pagination from "./Pagination";

const OrdersTable = () => {
  return (
    <Card className="overflow-hidden">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 border-b">

        <div>

          <h2 className="text-xl font-semibold">
            Recent Orders
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Manage and track all recent deliveries
          </p>

        </div>

        <div className="flex flex-row rounded-lg border border-gray-200 bg-white focus-within:ring-2 focus-within:ring-indigo-500">

            <Search size={18} className="ml-2 mt-4 text-gray-500"/>

          <input
            type="text"
            placeholder="Search orders..."
            className="w-72  py-3 pl-5 pr-4 outline-none "
          />

        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Order ID
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Customer
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Driver
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Amount
              </th>

              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                Status
              </th>

              <th className="px-6 py-4 text-center text-sm font-semibold text-gray-600">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {Orders.map((order) => (

              <TableRow
                key={order.id}
                order={order}
              />

            ))}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div className="border-t p-5">

        <Pagination />

      </div>

    </Card>
  );
};

export default OrdersTable;