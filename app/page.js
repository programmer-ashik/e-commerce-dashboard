import DasboardHero from "./Componnets/Dashboard/Dashboardbox/DasboardHero";
import DashboardBox from "./Componnets/Dashboard/Dashboardbox/DashboardBox";
import RecentOrderTable from "./Componnets/Dashboard/Dashboardbox/RecentOrderTable/RecentOrderTable";
import ChannelRevenue from "./share/chart/ChannelRevenue";
import RepeatCustomerChart from "./share/chart/RepeatCustomerChart";
import SalesReportChart from "./share/chart/SalesReportChart";
import SimpleAreaChart from "./share/chart/SimpleAreaChart";

export default function Home() {
  return (
    <div>
      <DasboardHero />
      <DashboardBox />
      <div className='my-6 flex flex-col sm:flex-row justify-between items-center gap-4'>
        <SimpleAreaChart />
        <ChannelRevenue />
      </div>
      <SalesReportChart />
      <RecentOrderTable />
      <RepeatCustomerChart />
    </div>
  );
}
