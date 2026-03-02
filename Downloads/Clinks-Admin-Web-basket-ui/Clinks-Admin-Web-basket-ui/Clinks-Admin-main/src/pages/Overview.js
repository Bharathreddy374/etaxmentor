// /src/pages/Overview.js
import React, { Component } from "react";
import { calculateOrderStats } from "../services/orderStatsApi";

import Notify from "../utils/Notify";
import StatsCard from "./components/stats-cards/StatsCard";
import OverviewTable from "./components/tables/OverViewTable";
import Sales from "./Sales";

/* ===== ICON COLORS ===== */
const ICON_COLOR = "#F64E60"; // original soft pink

/* ===== ICONS ===== */

// Vendor / Store Icon (Accepted)
const vendorIcon = (
  <g stroke="none" strokeWidth={1} fill="none" fillRule="evenodd">
    <rect x={0} y={0} width={24} height={24} />
    <path
      d="M4 9 L20 9 L18.5 5.5 C18.2 4.9 17.6 4.5 16.9 4.5 L7.1 4.5 C6.4 4.5 5.8 4.9 5.5 5.5 L4 9 Z"
      fill={ICON_COLOR}
      opacity="1"
    />
    <rect
      x={4}
      y={9}
      width={16}
      height={9}
      rx={1.5}
      fill={ICON_COLOR}
      opacity="0.85"
    />
    <rect x={9.5} y={11} width={3} height={5} rx={0.6} fill="#FFFFFF" />
  </g>
);

// Vendor Icon (Pending lighter)
const vendorIconPending = (
  <g
    stroke="none"
    strokeWidth={1}
    fill="none"
    fillRule="evenodd"
    opacity="0.85"
  >
    <rect x={0} y={0} width={24} height={24} />
    <path
      d="M4 9 L20 9 L18.5 5.5 C18.2 4.9 17.6 4.5 16.9 4.5 L7.1 4.5 C6.4 4.5 5.8 4.9 5.5 5.5 L4 9 Z"
      fill={ICON_COLOR}
      opacity="0.85"
    />
    <rect
      x={4}
      y={9}
      width={16}
      height={9}
      rx={1.5}
      fill={ICON_COLOR}
      opacity="0.45"
    />
  </g>
);

// Delivery Truck (Driver Accepted)
const driverIcon = (
  <g stroke="none" strokeWidth={1} fill="none" fillRule="evenodd">
    <rect x={0} y={0} width={24} height={24} />
    <path
      d="M3 10 L14 10 C14.5523 10 15 10.4477 15 11 L15 16 C15 16.5523 14.5523 17 14 17 L5 17 C4.4477 17 4 16.5523 4 16 L3 10 Z"
      fill={ICON_COLOR}
      opacity="1"
    />
    <path
      d="M15 11 L18.5 11 C18.8 11 19.1 11.1 19.3 11.3 L21 13.2 C21.3 13.5 21.5 13.9 21.5 14.3 L21.5 16
         C21.5 16.5523 21.0523 17 20.5 17 L15 17 L15 11 Z"
      fill={ICON_COLOR}
      opacity="0.8"
    />
    <circle cx={7} cy={18.5} r={1.5} fill={ICON_COLOR} />
    <circle cx={17.5} cy={18.5} r={1.5} fill={ICON_COLOR} />
  </g>
);

// Driver Pending (lighter truck)
const driverIconPending = (
  <g
    stroke="none"
    strokeWidth={1}
    fill="none"
    fillRule="evenodd"
    opacity="0.85"
  >
    <rect x={0} y={0} width={24} height={24} />
    <path
      d="M3 10 L14 10 C14.5523 10 15 10.4477 15 11 L15 16 C15 16.5523 14.5523 17 14 17 L5 17 C4.4477 17 4 16.5523 4 16 L3 10 Z"
      fill={ICON_COLOR}
      opacity="0.85"
    />
    <path
      d="M15 11 L18.5 11 C18.8 11 19.1 11.1 19.3 11.3 L21 13.2 C21.3 13.5 21.5 13.9 21.5 14.3 L21.5 16
        C21.5 16.5523 21.0523 17 20.5 17 L15 17 L15 11 Z"
      fill={ICON_COLOR}
      opacity="0.3"
    />
    <circle cx={7} cy={18.5} r={1.5} fill={ICON_COLOR} opacity="0.5" />
    <circle cx={17.5} cy={18.5} r={1.5} fill={ICON_COLOR} opacity="0.5" />
  </g>
);

// Orders Icon for Current Orders
const ordersIcon = driverIcon;

/* ===== COMPONENT ===== */
export default class Overview extends Component {
  constructor(props) {
    super(props);

    this.state = {
      stats: null,
      isLoadingStats: false,
      showSales: false,
    };
  }

  toggleSales = () => {
    this.setState((prev) => ({ showSales: !prev.showSales }));
  };

  handleOrdersLoaded = (orders) => {
    try {
      this.setState({ isLoadingStats: true });
      const stats = calculateOrderStats(orders);
      this.setState({ stats, isLoadingStats: false });
    } catch (err) {
      Notify.error("Failed to calculate stats");
      this.setState({ isLoadingStats: false });
    }
  };

  render() {
    const { stats, showSales } = this.state;

    return (
      <div className="container">
        {/* SALES DROPDOWN */}
        <div className="row wd-100 mb-5">
          <div className="col-12">
            <div className="card" style={{ borderRadius: "0.75rem" }}>
              <div
                className="card-header d-flex justify-content-between align-items-center"
                style={{ cursor: "pointer" }}
                onClick={this.toggleSales}
              >
                <h5 className="mb-0">Sales</h5>
                <span className="text-muted small">
                  {showSales ? "Hide ▲" : "Show ▼"}
                </span>
              </div>
              {showSales && (
                <div className="card-body">
                  <Sales />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* METRIC CARDS */}
        <div className="row wd-100">
          {stats && (
            <>
              {/* Current Orders */}
              <div className="col-lg-4 col-md-6 mb-5">
                <StatsCard
                  data={[
                    {
                      statsInfo: `${stats.current_orders.total}`,
                      title: "Current Orders",
                      icon: ordersIcon,
                    },
                    {
                      statsInfo: `${stats.current_orders.cork}`,
                      title: "Cork",
                    },
                    {
                      statsInfo: `${stats.current_orders.limerick}`,
                      title: "Limerick",
                    },
                  ]}
                />
              </div>

              {/* Vendor Accepted */}
              <div className="col-lg-4 col-md-6 mb-5">
                <StatsCard
                  data={[
                    {
                      statsInfo: `${stats.vendor_accepted.total}`,
                      title: "Vendor Accepted",
                      icon: vendorIcon,
                    },
                    {
                      statsInfo: `${stats.vendor_accepted.cork}`,
                      title: "Cork",
                    },
                    {
                      statsInfo: `${stats.vendor_accepted.limerick}`,
                      title: "Limerick",
                    },
                  ]}
                />
              </div>

              {/* Vendor Pending */}
              <div className="col-lg-4 col-md-6 mb-5">
                <StatsCard
                  data={[
                    {
                      statsInfo: `${stats.vendor_pending.total}`,
                      title: "Vendor Pending",
                      icon: vendorIconPending,
                    },
                    {
                      statsInfo: `${stats.vendor_pending.cork}`,
                      title: "Cork",
                    },
                    {
                      statsInfo: `${stats.vendor_pending.limerick}`,
                      title: "Limerick",
                    },
                  ]}
                />
              </div>

              {/* Driver Accepted */}
              <div className="col-lg-4 col-md-6 mb-5">
                <StatsCard
                  data={[
                    {
                      statsInfo: `${stats.driver_accepted.total}`,
                      title: "Driver Accepted",
                      icon: driverIcon,
                    },
                    {
                      statsInfo: `${stats.driver_accepted.cork}`,
                      title: "Cork",
                    },
                    {
                      statsInfo: `${stats.driver_accepted.limerick}`,
                      title: "Limerick",
                    },
                  ]}
                />
              </div>

              {/* Driver Pending */}
              <div className="col-lg-4 col-md-6 mb-5">
                <StatsCard
                  data={[
                    {
                      statsInfo: `${stats.driver_pending.total}`,
                      title: "Driver Pending",
                      icon: driverIconPending,
                    },
                    {
                      statsInfo: `${stats.driver_pending.cork}`,
                      title: "Cork",
                    },
                    {
                      statsInfo: `${stats.driver_pending.limerick}`,
                      title: "Limerick",
                    },
                  ]}
                />
              </div>
            </>
          )}
        </div>

        {/* ORDERS TABLE */}
        <OverviewTable onOrdersLoaded={this.handleOrdersLoaded} />
      </div>
    );
  }
}
