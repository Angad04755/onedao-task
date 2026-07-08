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
    <div className="space-y-8">

      {/* Statistics Cards */}

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
      </section>

      {/* Chart + Drivers */}

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2">
          <StatisticsChart />
        </div>

        <div className="space-y-4">
          {Drivers.map((driver) => (
            <DriverCard
              key={driver.id}
              {...driver}
            />
          ))}
        </div>

      </section>

      {/* Orders */}

      <section>
        <OrdersTable />
      </section>

    </div>
  );
};

export default DashboardHome;