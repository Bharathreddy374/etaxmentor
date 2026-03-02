import React from "react";

import moment from "moment";

import { withRouter } from "react-router-dom";

import LocationFormat from "../../../../utils/LocationFormat";
import BaseTable from "../BaseTable";
import General from "../../../../utils/General";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import FetchHelper from "../../../../utils/FetchHelper";

class ManageCustomersTable extends React.Component {
  constructor(props) {
    super(props);

    // this.state = {};
    this.state = {
      exporting: false,
    };
    this.table = React.createRef();
  }

  componentWillReceiveProps(nextProps) {
    this.setState(nextProps);
  }


//   async _exportData() {
//   try {
//     const tableState = this.table?.current?.state;

//     if (!tableState) {
//       alert("Table not ready.");
//       return;
//     }

//     // 1) Build the SAME URL as BaseTable
//     let exportState = {
//       ...tableState,
//       page: 0,
//       pageSize: 99999,          // fetch ALL results
//       sorted: [{ id: "created_at", desc: true }],
//     };

//     let url = this.table.current._getUrl(window.Api.Customers, exportState);
//     console.log("ManageCustomersTable export URL:", url);

//     // 2) Fetch using BaseTable’s FetchHelper (with auth)
//     const response = await FetchHelper.get(url, false);
//     console.log("Export response:", response);

//     const customers = response?.results || [];

//     if (!customers.length) {
//       alert("No customer data found.");
//       return;
//     }

//     // 3) Format data
//     const exportData = customers.map(customer => ({
//       Name:
//         `${customer?.user?.first_name ?? ""} ${customer?.user?.last_name ?? ""}`.trim(),
//       Email: customer?.user?.email || "-",
//       Phone: customer?.user?.phone_number || "-",
//       Orders: customer?.order_count ?? 0,
//       LastOrder:
//         customer?.last_order_at
//           ? moment(customer?.last_order_at).format("DD MMM YYYY - hh:mm A")
//           : "-",
//     }));

//     // 4) Create workbook
//     const worksheet = XLSX.utils.json_to_sheet(exportData);
//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Customers");

//     // 5) Generate XLSX file
//     const excelBuffer = XLSX.write(workbook, {
//       bookType: "xlsx",
//       type: "array",
//     });

//     const blob = new Blob([excelBuffer], {
//       type: "application/octet-stream",
//     });

//     saveAs(blob, `customers_export_${Date.now()}.xlsx`);
//   } catch (err) {
//     console.error("Export failed", err);
//     alert("Failed to export data.");
//   }
// }










  async _exportData() {
  try {
    this.setState({ exporting: true });

    const tableState = this.table?.current?.state;

    if (!tableState) {
      alert("Table not ready.");
      this.setState({ exporting: false });
      return;
    }

    // 1) Build URL like BaseTable
    let exportState = {
      ...tableState,
      page: 0,
      pageSize: 99999,
      sorted: [{ id: "created_at", desc: true }],
    };

    let url = this.table.current._getUrl(window.Api.Customers, exportState);
    console.log("ManageCustomersTable export URL:", url);

    // 2) Authenticated request with FetchHelper
    const response = await FetchHelper.get(url, false);
    console.log("Export response:", response);

    const customers = response?.results || [];

    if (!customers.length) {
      alert("No customer data found.");
      this.setState({ exporting: false });
      return;
    }

    // 3) Format rows
    const exportData = customers.map(customer => ({
      Name:
        `${customer?.user?.first_name ?? ""} ${customer?.user?.last_name ?? ""}`.trim(),
      Email: customer?.user?.email || "-",
      Phone: customer?.user?.phone_number || "-",
      Orders: customer?.order_count ?? 0,
      LastOrder:
        customer?.last_order_at
          ? moment(customer?.last_order_at).format("DD MMM YYYY - hh:mm A")
          : "-",
    }));

    // 4) Build XLSX
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Customers");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });

    // 5) Download file
    saveAs(blob, `customers_export_${Date.now()}.xlsx`);

  } catch (err) {
    console.error("Export failed", err);
    alert("Failed to export data.");
  } finally {
    // always stop loading, even if error occurs
    this.setState({ exporting: false });
  }
}

















  _getColumns() {
    return [
      {
        Header: () => <strong className="header__clr">USER</strong>,
        id: "user__first_name",
        Cell: (rowInfo) => {
          let customer = rowInfo.original;

          let nameDetails = `${General.toTitleCase(
            customer?.user?.first_name
          )} ${General.toTitleCase(customer?.user?.last_name)}`;

          if (!nameDetails) {
            return "-";
          }

          return (
            <>
              <span>{nameDetails}</span>
              <br />
              <a
                href="javascript:;"
                className="font-size-sm text-dark-50 text-hover-primary"
              >
                {customer?.user?.email ?? "-"}
              </a>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">PHONE NUMBER</strong>,
        id: "phone_number",
        sortable: false,
        Cell: (rowInfo) => {
          let customer = rowInfo.original;

          let phoneNumber = customer?.user?.phone_number;

          if (!phoneNumber) {
            return "-";
          }

          return <span>{phoneNumber}</span>;
        },
      },
      {
        Header: () => <strong className="header__clr">ORDERS</strong>,
        id: "order_count",
        Cell: (rowInfo) => {
          let customer = rowInfo.original;

          let orderCount = customer?.order_count;

          return (
            <>
              <span>{orderCount}</span>
            </>
          );
        },
      },
      {
        Header: () => <strong className="header__clr">LAST ORDER</strong>,
        id: "last_order_at",
        Cell: (rowInfo) => {
          let customer = rowInfo.original;

          let lastOrder = `${moment(customer?.last_order_at).format(
            "DD MMM YYYY - hh:mm A"
          )}`;

          return (
            <>
              <span>{customer?.last_order_at !== null ? lastOrder : "-"}</span>
            </>
          );
        },
      },

      {
        Header: () => <strong className="header__clr">ACTIONS</strong>,
        id: "id",
        sortable: false,
        Cell: (rowInfo) => {
          let customer = rowInfo.original;

          let customerId = customer.user.id;

          return (
            <>
              <span style={{ width: 211 }}>
                {" "}
                <a
                  href={`/manage-customers/${customerId}`}
                  className="btn btn-icon btn-sm btn-pill btn-outline-primary mr-2"
                  data-toggle="popover"
                  data-content="Manage User"
                >
                  {" "}
                  <span className="svg-icon svg-icon-md">
                    {" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      width="24px"
                      height="24px"
                      viewBox="0 0 24 24"
                      version="1.1"
                    >
                      {" "}
                      <g
                        stroke="none"
                        strokeWidth={1}
                        fill="none"
                        fillRule="evenodd"
                      >
                        {" "}
                        <rect x={0} y={0} width={24} height={24} />{" "}
                        <path
                          d="M8,17.9148182 L8,5.96685884 C8,5.56391781 8.16211443,5.17792052 8.44982609,4.89581508 L10.965708,2.42895648 C11.5426798,1.86322723 12.4640974,1.85620921 13.0496196,2.41308426 L15.5337377,4.77566479 C15.8314604,5.0588212 16,5.45170806 16,5.86258077 L16,17.9148182 C16,18.7432453 15.3284271,19.4148182 14.5,19.4148182 L9.5,19.4148182 C8.67157288,19.4148182 8,18.7432453 8,17.9148182 Z"
                          fill="#FF5E8A"
                          fillRule="nonzero"
                          transform="translate(12.000000, 10.707409) rotate(-135.000000) translate(-12.000000, -10.707409) "
                        />{" "}
                        <rect
                          fill="#FF5E8A"
                          opacity="0.3"
                          x={5}
                          y={20}
                          width={15}
                          height={2}
                          rx={1}
                        />{" "}
                      </g>{" "}
                    </svg>
                  </span>{" "}
                </a>{" "}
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
        {/* <div className="d-flex justify-content-end mb-4">
          <button 
            onClick={() => this._exportData()}
            className="btn btn-success btn-sm"
          >
            Export Customers (XLSX)
          </button>
        </div> */}


        <div className="d-flex justify-content-end mb-4">
        <button
          onClick={() => this._exportData()}
          className="btn btn-success btn-sm"
          disabled={this.state.exporting}
        >
          {this.state.exporting ? (
            <>
              <span className="spinner-border spinner-border-sm mr-2"></span>
              Exporting...
            </>
          ) : (
            "Export Customers (XLSX)"
          )}
        </button>
      </div>



        <BaseTable
          {...tableProps}
          ref={this.table}
          title={this.props.title}
          loading={isLoading}
          endpoint={`${window.Api.Customers}`}
          noDataMessage={"No customers found"}
          columns={columns}
          showPagination={true}
          defaultSorted={[
            {
              id: "created_at",
              desc: true,
            },
          ]}
          getTdProps={(state, rowInfo, column, instance) => {
            return {
              style: {
                paddingLeft: 10,
                overflow: column.Header === "Actions" ? "visible" : "hidden",
              },
            };
          }}
        />
      </>
    );
  }
}

ManageCustomersTable.defaultProps = {
  title: "All Users",
  showPagination: true,
  showPaginationTop: true,
  showPaginationBottom: true,
};

export default withRouter(ManageCustomersTable);
