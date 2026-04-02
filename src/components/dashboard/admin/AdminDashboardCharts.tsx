import React, { useState } from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import {
  useGetAdminDashboardStatsQuery,
  //   useGetCategorySalesQuery,
  //   useGetVendorRevenueQuery,
} from "@/store/api/dashboardApi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const AdminDashboardCharts = () => {
  const [chartType, setChartType] = useState<"revenue" | "category">("revenue");
  const [revenueFilter, setRevenueFilter] = useState("monthly");

  const { data: stats } = useGetAdminDashboardStatsQuery({});

  const revenueData =
    revenueFilter === "weekly"
      ? stats?.data?.weeklyRevenue
      : stats?.data?.monthlyRevenue;

  // Chart Config's
  const revenueChartOptions: ApexOptions = {
    chart: { type: "bar", toolbar: { show: false } },

    plotOptions: {
      bar: {
        borderRadius: 2,
        columnWidth: "45%",
      },
    },

    xaxis: {
      categories: revenueData?.labels || [],
    },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${val}`,
    },
    fill: {
      type: "gradient",
    },
  };

  const categoryChartOptions: ApexOptions = {
    labels: stats?.data?.categorySales.labels || [],

    legend: { position: "bottom" },
    dataLabels: {
      enabled: true,
      formatter: (val) => `${(val as number).toFixed(1)}%`,
      style: {
        fontSize: "12px",
        fontWeight: "bold",
        colors: ["#fff"],
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 0.8,
        inverseColors: true,
        stops: [0, 100],
      },
    },
  };
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 text-black">
      {/* header */}
      <div className="flex justify-between items-center mb-4">
        <h5 className="font-zeroBold text-lg">Analytics Overview</h5>
        {/* Tabs */}
        <div className="flex rounded-lg p-1">
          <Button
            type="button"
            variant="outline"
            onClick={() => setChartType("revenue")}
            className={`px-4 py-1.5 text-sm rounded-md transition cursor-pointer shadow-none border-none ${
              chartType === "revenue"
                ? " text-black shadow font-semibold"
                : "text-gray-500 bg-transparent"
            }`}
          >
            Revenue
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => setChartType("category")}
            className={`px-4 py-1.5 text-sm rounded-md transition cursor-pointer shadow-none border-none ${
              chartType === "category"
                ? " text-black shadow font-semibold"
                : "text-gray-500 bg-transparent"
            }`}
          >
            Category
          </Button>
        </div>
      </div>

      {/* Sub header */}
      <div className="flex justify-between items-center mb-3">
        <p className="text-sm text-gray-500">
          {chartType === "revenue"
            ? "Track your revenue performance"
            : "Sales distribution by category"}
        </p>

        {/* Filter */}
        {chartType === "revenue" && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="px-3 py-1.5 text-xs rounded-md border border-gray-300 text-gray-600 flex items-center gap-2 capitalize hover:bg-gray-50 transition outline-none">
                {revenueFilter}
                <ChevronDown size={14} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-32 border border-gray-300"
            >
              {["weekly", "monthly"].map((item) => (
                <DropdownMenuItem
                  key={item}
                  onClick={() => setRevenueFilter(item)}
                  className={`capitalize cursor-pointer   ${
                    revenueFilter === item
                      ? "bg-gray-100 font-semibold  border border-gray-300"
                      : ""
                  }`}
                >
                  {item}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Chart */}
      <div className="w-full h-65">
        {chartType === "revenue" ? (
          <Chart
            options={revenueChartOptions}
            series={[
              {
                name: "Revenue",
                data: revenueData?.series || [],
              },
            ]}
            type="bar"
            height="100%"
          />
        ) : (
          <Chart
            options={categoryChartOptions}
            series={stats?.data?.categorySales.series || []}
            type="donut"
            height="100%"
          />
        )}
      </div>
    </div>
  );
};

export default AdminDashboardCharts;
