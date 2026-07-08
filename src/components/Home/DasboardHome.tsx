import {
  ClipboardList,
  DollarSign,
  BriefcaseBusiness,
} from "lucide-react";

import StatCard from "../cards/StatCard";
import DriverCard from "../cards/DriverCard";
import StatisticsChart from "../chart/StatisticsChart";
import OrdersTable from "../table/OrdersTable";

import { Statistics } from "../data/Statistics";
import { Drivers } from "../data/Drivers";

const icons = {
  orders: ClipboardList,
  earnings: DollarSign,
  profits: BriefcaseBusiness,
};

const DashboardHome = () => {
  return (
    <div className="space-y-6">

      {/* Top Section */}

      <div className="grid grid-cols-12 gap-6">

        {/* Left Side */}

        <div className="col-span-8 space-y-6">

          {/* Stats */}

          <div className="grid grid-cols-3 gap-5">

            {Statistics.map((item) => {
              const Icon = icons[item.icon];

              return (
                <StatCard
                  key={item.id}
                  title={item.title}
                  value={item.value}
                  percentage={item.percentage}
                  color={item.color}
                  Icon={Icon}
                />
              );
            })}

          </div>

          {/* Chart */}

          <StatisticsChart />

        </div>

        {/* Right Side */}

        <div className="col-span-4">

          <div className="rounded-2xl bg-white p-6 shadow-sm">

            <div className="mb-5 flex items-center justify-between">

              <h2 className="text-xl font-bold">
                Top Drivers
              </h2>

              <button className="text-indigo-600">
                View All
              </button>

            </div>

            <div className="space-y-4">

              {Drivers.map((driver) => (
                <DriverCard
                  key={driver.id}
                  {...driver}
                />
              ))}

            </div>

          </div>

        </div>

      </div>

      {/* Orders */}

      <OrdersTable />

    </div>
  );
};

export default DashboardHome;