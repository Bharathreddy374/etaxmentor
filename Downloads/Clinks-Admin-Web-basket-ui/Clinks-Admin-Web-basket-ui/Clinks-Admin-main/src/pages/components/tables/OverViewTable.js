import React from "react";

import moment from "moment";

import { withRouter } from "react-router-dom";

import LocationFormat from "../../../utils/LocationFormat";
import Currency from "../../../utils/Currency";
import General from "../../../utils/General";
import Backend from "../../../utils/Backend";
import Notify from "../../../utils/Notify";

import BaseTable from "./BaseTable";

const STATUS_FILTERS = {
  name: {
    api: "statuses",
    display: "Status",
  },
  values: [
    {
      label: "All",
      value: null,
    },
    {
      label: "Pending",
      value: "pending",
    },
    {
      label: "Accepted",
      value: "accepted",
    },
    {
      label: "Looking for Driver",
      value: "looking_for_driver",
    },
    {
      label: "Rejected",
      value: "rejected",
    },
  ],
};

const DELIVERY_STATUS_FILTERS = {
  name: {
    api: "delivery_statuses",
    display: "Delivery Status",
  },
  values: [
    {
      label: "All",
      value: null,
    },
    {
      label: "Pending",
      value: "pending",
    },
    {
      label: "Out For Delivery",
      value: "out_for_delivery",
    },
    {
      label: "Failed",
      value: "failed",
    },
    {
      label: "Returned",
      value: "returned",
    },
    {
      label: "Delivered",
      value: "delivered",
    },
  ],
};

class OverviewTable extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      isLoading: false,
      nextProps: {},
      drivers: [],
    };
    this.table = React.createRef();
    this._getDrivers();
  }

  componentWillReceiveProps(nextProps) {
    this.setState(nextProps);
  }

  _renderAddress(address) {
    return <span>{address ? LocationFormat.fullAddress(address) : "-"}</span>;
  }

  _getDrivers() {
    Backend.getDrivers()
      .then((data) => {
        this.setState({ drivers: data });
        console.log(data);
      })
      .catch((error) => {
        Notify.error(error.message);
        console.log(error.message);
      });
  }

  _acceptOrder(event, orderId) {
    const driverId = event.target.value;
    let data = {
      driver: driverId,
      status: 'accepted',
    };
    this.setState({ isLoading: true });
    Backend.updateDeliveryRequest(orderId, data)
      .then(res => {
        console.log(res);
        this.setState({ res, isLoading: false });
        window.location.reload();
      })
      .catch(err => {
        Notify.error(err.message);
        console.log('Oops!', err.message);
        this.setState({ isLoading: false });
      });
  }

  _completeOrder(orderId) {
    this.setState({ isLoading: true });
    Backend.completeOrder(orderId)
      .then((data) => {
        this.setState({ data, isLoading: false });
        window.location.reload();
      })
      .catch((error) => {
        Notify.error(error.message);
        this.setState({ isLoading: false });
      });
  }

  _getColumns() {
    return [
      {
        Header: () => <strong className="header__clr">ORDER NO.</strong>,
        id: "id",
        width: 95,
        Cell: (rowInfo) => {
          let order = rowInfo.original;
          let orderNumber = `${order.id}`;

          if (!orderNumber) {
            return "-";
          }

          return (
            <>
              <span className="text-dark-75 font-weight-bold line-height-sm">
                {orderNumber}
              </span>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">DETAILS</strong>,
        id: "address",
        width: 140,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let vendor = General.toTitleCase(order?.venue?.company?.title);

          let address = order?.data.customer_address;

          if (!vendor || !address) {
            return "-";
          }

          const handleClick = () => {
            console.log("Cell clicked");
            if (rowInfo && rowInfo.original && rowInfo.original.data.customer_address) {
              const address = `${rowInfo.original.data.customer_address.latitude} ${rowInfo.original.data.customer_address.longitude}`;
              const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
              window.open(googleMapsUrl, "_blank");
            }  
          };

          return (
            <>
              <div className="ml-0 overflow-hidden" onClick={handleClick} style={{ cursor: 'pointer'}}>
                <div className="text-dark-75 font-weight-bold line-height-sm">
                  {vendor}
                </div>
                <a href="javascript:;" className="font-size-sm text-dark-50">
                  {this._renderAddress(address)}
                </a>
              </div>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">STATUS</strong>,
        id: "status",
        width: 90,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let labelClass = "";
          let status = "";

          if (order.status === "accepted") {
            labelClass = "label-light-success";
            status = "Accepted";
          } else if (order.status === "pending") {
            labelClass = "label-dark-75";
            status = "Pending";
          } else if (order.status === "looking_for_driver") {
            labelClass = "label-light-info";
            status = "Looking For Driver";
          } else if (order.status === "rejected") {
            labelClass = "label-danger";
            status = "Rejected";
          }

          if (!status) {
            return "-";
          }

          return (
            <span className={`label ${labelClass} label-inline label-pill`}>
              {status}
            </span>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">DELIVERY</strong>,
        id: "delivery_status",
        width: 90,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let labelClass = "";
          let deliveryStatus = "";

          if (order.delivery_status === "delivered") {
            labelClass = "label-light-success";
            deliveryStatus = "Delivered";
          } else if (order.delivery_status === "pending") {
            labelClass = "label-light-info";
            deliveryStatus = "Pending";
          } else if (order.delivery_status === "failed") {
            labelClass = "label-dark-75";
            deliveryStatus = "Failed";
          } else if (order.delivery_status === "returned") {
            labelClass = "label-danger";
            deliveryStatus = "Returned";
          } else if (order.delivery_status === "out_for_delivery") {
            labelClass = "label-warning";
            deliveryStatus = "Out For Delivery";
          }

          if (!deliveryStatus) {
            return "-";
          }

          return (
            <>
              <span className={`label ${labelClass} label-inline label-pill`}>
                {deliveryStatus}
              </span>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">DRIVER</strong>,
        id: "user__first_name",
        width: 140,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let driver = "";

          if (order?.driver?.user) {
            driver = `${General.toTitleCase(
              order?.driver?.user?.first_name
            )} ${General.toTitleCase(order?.driver?.user?.last_name)}`;
          } else if (order.status === "rejected") {
            driver = "-";
          } else {
            driver = (
              <select
                onChange={(e) => this._acceptOrder(e, order.id)}
                className="form-control"
              >
                <option value="">Select Driver</option>
                {this.state.drivers.results.map((driver) => (
                  <option key={driver.user.id} value={driver.user.id}>
                    {`${General.toTitleCase(driver.user.first_name)} ${General.toTitleCase(driver.user.last_name)}`}
                  </option>
                ))}
              </select>
            );
          }

          return (
            <>
              <div className="overflow-hidden">{driver}</div>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">DRIVER FEE</strong>,
        id: "id",
        width: 100,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let driverFee = order.payment?.delivery_fee + order.payment.tip;

          if (!driverFee) {
            return "-";
          }

          return (
            <>
              <span>{Currency.format(driverFee)}</span>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">SERVICE FEE</strong>,
        id: "id",
        width: 100,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let serviceFee = order.payment?.service_fee;

          if (!serviceFee) {
            return "-";
          }

          return (
            <>
              <span>{Currency.format(serviceFee)}</span>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">TOTAL</strong>,
        id: "price",
        width: 90,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let cost = order?.payment?.total;

          if (!cost) {
            return "-";
          }

          return (
            <>
              <span>{Currency.format(cost)}</span>
            </>
          );
        },
      },
      {
        Header: () => (
          <strong className="header__clr">ORDER DATE / TIME</strong>
        ),
        id: "created_at",
        width: 140,
        Cell: (rowInfo) => {
          let order = rowInfo.original;
          let createdAt = `${moment(order.created_at).format(
            "DD MMM YYYY - hh:mm A"
          )}`;

          if (!order?.created_at) {
            return "-";
          }

          return (
            <>
              <div className="text-dark-75 font-weight-bold line-height-sm overflow-hidden">
                {createdAt}
              </div>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">ACTIONS</strong>,
        id: "id",
        width: 90,
        sortable: false,
        Cell: (rowInfo) => {
          let order = rowInfo.original;

          let contactEmail = order?.venue?.contact_email;

          return (
            <>
              <span style={{ width: 130 }}>
                <a
                  href={`mailto: ${contactEmail}`}
                  target="_blank"
                  className="btn btn-icon btn-sm btn-pill btn-outline-primary ml-3"
                  data-toggle="popover"
                  data-content="Contact Vendor"
                >
                  <span className="svg-icon svg-icon-md">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      width="24px"
                      height="24px"
                      viewBox="0 0 24 24"
                      version="1.1"
                    >
                      <g
                        stroke="none"
                        strokeWidth={1}
                        fill="none"
                        fillRule="evenodd"
                      >
                        <rect x={0} y={0} width={24} height={24} />{" "}
                        <path
                          d="M5,6 L19,6 C20.1045695,6 21,6.8954305 21,8 L21,17 C21,18.1045695 20.1045695,19 19,19 L5,19 C3.8954305,19 3,18.1045695 3,17 L3,8 C3,6.8954305 3.8954305,6 5,6 Z M18.1444251,7.83964668 L12,11.1481833 L5.85557487,7.83964668 C5.4908718,7.6432681 5.03602525,7.77972206 4.83964668,8.14442513 C4.6432681,8.5091282 4.77972206,8.96397475 5.14442513,9.16035332 L11.6444251,12.6603533 C11.8664074,12.7798822 12.1335926,12.7798822 12.3555749,12.6603533 L18.8555749,9.16035332 C19.2202779,8.96397475 19.3567319,8.5091282 19.1603533,8.14442513 C18.9639747,7.77972206 18.5091282,7.6432681 18.1444251,7.83964668 Z"
                          fill="#FF5E8A"
                        />
                      </g>
                    </svg>
                  </span>
                </a>
                <a
                  href="javascript:;"
                  className="btn btn-icon btn-sm btn-pill btn-outline-primary ml-3"
                  data-toggle="popover"
                  data-content="Complete Order"
                  title="Complete Order"
                  onClick={() => this._completeOrder(order?.id)}
                >
                  <span className="svg-icon svg-icon-md">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      width="24px"
                      height="24px"
                      viewBox="0 0 24 24"
                      version="1.1"
                    >
                      <g
                        stroke="none"
                        strokeWidth={1}
                        fill="none"
                        fillRule="evenodd"
                      >
                        <path fill="#C63030" d="M12 22.588c-5.839 0-10.588-4.75-10.588-10.588C1.412 6.161 6.161 1.412 12 1.412c5.839 0 10.588 4.75 10.588 10.588 0 5.839-4.75 10.588-10.588 10.588M12 0C5.383 0 0 5.383 0 12s5.383 12 12 12 12-5.383 12-12S18.617 0 12 0M10.679 14.474 7.288 11.084l-1.025 1.025 4.389 4.389 6.503-6.503-1.025-1.025-6.451 6.504Z" />
                      </g>
                    </svg>
                  </span>
                </a>
              </span>
            </>
          );
        },
      },
    ];
  }

  render() {
    const { isLoading } = this.state;

    const columns = this._getColumns();

    let tableProps = {};

    return (
      <>
        <BaseTable
          {...tableProps}
          ref={this.table}
          title={this.props.title}
          loading={isLoading}
          endpoint={`${window.Api.Orders}`}
          noDataMessage={"No orders found"}
          columns={columns}
          filters={[STATUS_FILTERS, DELIVERY_STATUS_FILTERS]}
          showPagination={false}
          defaultSorted={[
            {
              id: "created_at",
              desc: true,
            },
          ]}
          onOrdersLoaded={this.props.onOrdersLoaded}
          getTdProps={(state, rowInfo, column, instance) => {
            return {
              onClick: () => {return;},
              style: {
                paddingLeft: 10,
                overflow: column.Header === "Actions" ? "visible" : "hidden",
                cursor: "pointer", // Change cursor to pointer for better UX
              },
            };
          }}
          renderToolbar={(rowInfo) => {
            return (
              <div className="kt-portlet__head-toolbar">
                <div className="kt-portlet__head-wrapper">
                  <div className="row align-items-right">
                    <div className="col-md-12 my-2 my-md-0">
                      <div className="dropdown dropdown-inline mr-2">
                        <a
                          href="/order-history"
                          className="btn btn-primary font-weight-bolder w-100"
                        >
                          View All
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          }}
        />
      </>
    );
  }
}

OverviewTable.defaultProps = {
  title: "Latest Orders",
  showPagination: true,
  showPaginationTop: true,
  showPaginationBottom: true,
};

export default withRouter(OverviewTable);
