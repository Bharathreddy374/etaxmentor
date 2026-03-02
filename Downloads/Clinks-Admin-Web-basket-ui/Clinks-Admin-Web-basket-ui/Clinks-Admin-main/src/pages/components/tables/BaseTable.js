import React from "react";

import Card from "../Card";

import ReactTable from "react-table";

import FetchHelper from "../../../utils/FetchHelper";
import General from "../../../utils/General";
import Notify from "../../../utils/Notify";

import "react-table/react-table.css";

const OBJECTS_FILTERS = {
  name: {
    api: "objects",
    display: "Status",
  },
  values: [
    {
      label: "All",
      value: "all",
    },
    {
      label: "Active",
      value: "active",
    },
    {
      label: "Hidden",
      value: "deleted",
    },
  ],
};

export default class BaseTable extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      loading: true,
      data: [],
      pagesNo: 0,
      searchTerm: this.props.searchTerm || "",
      csvData: [],
      filterValue: { objects: "active" },
      searchFilter: this.props.searchFilter,
      filters: this.props.filters ? [...this.props.filters] : [],
      extraParams: this.props.extraParams || {},
    };

    this.reactTable = React.createRef();
    this.csvLink = React.createRef();
    this.manualReload = this.manualReload.bind(this);
  }

  // componentWillReceiveProps(nextProps) {
  //   let refresh = this.props.endpoint !== nextProps.endpoint;
  //   this.setState(nextProps, () => {
  //     if (refresh) {
  //       this.refresh();
  //     }
  //   });
  // }

  componentWillReceiveProps(nextProps) {
    if (nextProps.extraParams !== this.props.extraParams) {
      this.setState({ extraParams: nextProps.extraParams }, () => {
        this.manualReload();
      });
    }

    if (nextProps.endpoint !== this.props.endpoint) {
      this.refresh();
    }

    if (nextProps.searchTerm !== this.props.searchTerm) {
      this.setState({ searchTerm: nextProps.searchTerm || "" }, () => {
        this.manualReload();
      });
    }
  }

  refresh() {
    let current = this.reactTable.current;
    if (current) {
      this.setState(
        { pagesNo: 1, loading: false },
        this._fetchData(current.state, current)
      );
    }
  }

  _handleSearch = General.debounce(() => {
    let current = this.reactTable.current;
    this.setState({ updated: !this.state.updated });
  }, 500);

  manualReload = () => {
    console.log("manualReload triggered. Reloading table...");
    this.setState({ updated: !this.state.updated });
  };

  _handleFilterChange(event) {
    let { filterValue } = this.state;

    filterValue[event.target.name] = event.target.value;
    this.setState({ filterValue }, () => this._handleSearch());
  }

  _getUrl(endpoint, state) {
    let params = {
      ...this.props.params,
      // page_size: state.pageSize,
      page_size: 9999,
      page: state.page + 1,
      pagination_type: "page",
      search_term: this.props.searchTerm || this.state.searchTerm,
    };

    // Inject external params (e.g., start_date, end_date)
    params = {
      ...params,
      ...this.state.extraParams,
    };

    let sorted = state.sorted[0];
    if (sorted) {
      let orderBy = sorted.id;
      orderBy = orderBy.replace(/\./g, "__");
      if (sorted.desc) {
        orderBy = `-${orderBy}`;
      }
      params["order_by"] = orderBy;
    }

    if (this.state.filterValue) {
      Object.entries(this.state.filterValue).forEach((filter) => {
        params[filter[0]] = filter[1];
      });
    }

    return this._addParams(endpoint, params);
  }

  _fetchData(state, instance) {
    const notifyLoadingChange = (status) => {
      if (typeof this.props.onLoadingChange === "function") {
        this.props.onLoadingChange(status);
      }
    };

    this.setState({ loading: true });
    notifyLoadingChange(true);
    let url = this._getUrl(this.props.endpoint, state);
    console.log("BaseTable _fetchData url: ", url);

    if (this.props.endpoint === "") {
      this.setState({
        data: this.props.mockData,
        pagesNo: 1,
        loading: false,
      });
      notifyLoadingChange(false);
      return;
    }

    FetchHelper.get(url, false)
      .then((response) => {
        console.log("Fetched driver list:", response.results);

        // Start with raw results from API
        let results = response.results || [];
        // -------------------------------
        const extraParams = this.state.extraParams || {};

        if (
          extraParams.start_date ||
          extraParams.end_date ||
          extraParams.driver_id ||
          extraParams.month ||
          extraParams.year
        ) {
          const start = extraParams.start_date
            ? new Date(extraParams.start_date + "T00:00:00")
            : null;

          const end = extraParams.end_date
            ? new Date(extraParams.end_date + "T23:59:59")
            : null;

          const filterDriverName = extraParams.driver_id
            ? String(extraParams.driver_id).trim().toLowerCase()
            : null;

          const filterMonth = extraParams.month
            ? Number(extraParams.month)
            : null;

          const filterYear = extraParams.year ? Number(extraParams.year) : null;

          results = results.filter((row) => {
            if (!row.created_at) return false;

            const createdAt = new Date(row.created_at);

            // DATE RANGE
            if (start && createdAt < start) return false;
            if (end && createdAt > end) return false;

            // MONTH
            if (filterMonth && createdAt.getMonth() + 1 !== filterMonth)
              return false;

            // YEAR
            if (filterYear && createdAt.getFullYear() !== filterYear)
              return false;

            // DRIVER (Compare FULL NAME)
            if (filterDriverName) {
              if (!row.driver || !row.driver.user) return false;

              const rowDriverName =
                `${row.driver.user.first_name} ${row.driver.user.last_name}`
                  .trim()
                  .toLowerCase();

              if (rowDriverName !== filterDriverName) return false;
            }

            return true;
          });
        }

        this.setState({
  data: results,
  pagesNo: Math.ceil(response.count / state.pageSize),
  totalRecords: response.count,
  loading: false,
});

notifyLoadingChange(false);

// 🔹 NEW: tell Overview "here are all the orders"
if (this.props.onOrdersLoaded) {
  this.props.onOrdersLoaded(results);
}

// (keep existing callback if someone else uses it)
if (this.props.onDataLoaded) {
  this.props.onDataLoaded(results);
}

      })
      .catch((error) => {
        console.error("Fetch error in BaseTable: ", error);
        this.setState({ loading: false });
        notifyLoadingChange(false);
      });
  }

  _addParams(url, params) {
    if (Object.keys(params).length === 0) {
      return url;
    }

    // TODO: switch to an actual url helper here to avoid bugs/edge cases
    if (url.indexOf("?") === -1) {
      url += "?";
    } else if (!url.endsWith("&")) {
      url += "&";
    }

    Object.keys(params).forEach(function (key) {
      url += key + "=" + params[key] + "&";
    });

    // remove last '&'
    url = url.slice(0, -1);
    return url;
  }

  // _exportPressed() {
  //   if (this.state.exporting) {
  //     return;
  //   }

  //   let exportableColumns = this.props.columns.filter(
  //     (column) => column.exportable != false
  //   );

  //   let prefetchRelated = [];
  //   let columns = exportableColumns.map((column) => {
  //     let data = {
  //       name: column.Header,
  //       accessor: column.id || column.accessor,
  //       type: column.type,
  //       format: column.format,
  //     };

  //     data.accessor.replace(/\./g, "__");
  //     if (data.accessor.indexOf("__") !== -1) {
  //       prefetchRelated.push(data.accessor);
  //     }
  //     return data;
  //   });

  //   let data = {
  //     export: true,
  //     options: encodeURIComponent(
  //       JSON.stringify({
  //         columns,
  //         prefetch_related: prefetchRelated,
  //         select_related: [],
  //       })
  //     ),
  //     search_term: this.state.searchTerm,
  //   };

  //   if (this.state.searchFilter) {
  //     data[this.props.searchFilterName] = this.state.searchFilter;
  //   }

  //   if (this.props.defaultSorted && this.props.defaultSorted.length > 0) {
  //     data.order_by = this.props.defaultSorted[0].id.replace(/\./g, "__");
  //     if (this.props.defaultSorted[0].desc) {
  //       data.order_by = "-" + data.order_by;
  //     }
  //   }

  //   let endpoint = this._addParams(this.props.endpoint, data);

  //   this.setState({ exporting: true });
  //   FetchHelper.download(endpoint, `${this.props.title}.csv`)
  //     .then(() => {
  //       this.setState({ exporting: false });
  //     })
  //     .catch((error) => {
  //       Notify.error(error.message);
  //     });
  // }

  //   _exportPressed = () => {
  //   const { data } = this.state;

  //   if (!data || data.length === 0) {
  //     Notify.error("No data available to export.");
  //     return;
  //   }

  //   try {
  //     // ---- CSV EXPORT ----
  //     const csvHeaders = Object.keys(data[0]);
  //     const csvRows = [
  //       csvHeaders.join(","), // header row
  //       ...data.map(row =>
  //         csvHeaders
  //           .map(key => {
  //             let value = row[key];
  //             if (typeof value === "object") {
  //               value = JSON.stringify(value);
  //             }
  //             return `"${value ?? ""}"`;
  //           })
  //           .join(",")
  //       )
  //     ].join("\n");

  //     // Create CSV blob
  //     const csvBlob = new Blob([csvRows], { type: "text/csv;charset=utf-8;" });

  //     // Auto file name with date
  //     const fileNameBase = `Drivers_Payroll_${new Date().toISOString().slice(0, 10)}_Filtered`;

  //     // Download CSV
  //     const csvLink = document.createElement("a");
  //     csvLink.href = URL.createObjectURL(csvBlob);
  //     csvLink.download = `${fileNameBase}.csv`;
  //     csvLink.click();

  //     // ---- XLSX EXPORT ----
  //     const XLSX = require("xlsx");

  //     // Convert data to worksheet
  //     const worksheet = XLSX.utils.json_to_sheet(data);

  //     // Workbook
  //     const workbook = XLSX.utils.book_new();
  //     XLSX.utils.book_append_sheet(workbook, worksheet, "Payroll");

  //     // Export XLSX
  //     XLSX.writeFile(workbook, `${fileNameBase}.xlsx`);

  //     Notify.success("Export completed.");
  //   } catch (error) {
  //     console.error("Export error:", error);
  //     Notify.error("Failed to export. Check console.");
  //   }
  // };

  // _exportPressed = () => {
  //   const { data } = this.state;

  //   if (!data || data.length === 0) {
  //     Notify.error("No filtered data available to export.");
  //     return;
  //   }

  //   try {
  //     // ------------------------------
  //     // 1. FLATTEN DATA FOR EXPORT
  //     // ------------------------------
  //     const exportData = data.map((row) => {
  //       return {
  //         ID: row.id ?? "",
  //         Driver: row.driver
  //           ? `${row.driver.user.first_name} ${row.driver.user.last_name}`
  //           : "",
  //         DriverPhone: row.driver?.user?.phone || "",
  //         OrderID: row.order_id || "",
  //         Amount: row.amount || "",
  //         Distance: row.distance || "",
  //         CreatedAt: row.created_at
  //           ? new Date(row.created_at).toLocaleString()
  //           : "",
  //         Status: row.status || "",
  //         ...row, // keep any other primitive fields
  //       };
  //     });

  //     // ------------------------------
  //     // 2. EXPORT AS CSV
  //     // ------------------------------
  //     const headers = Object.keys(exportData[0]);

  //     const csvRows = [
  //       headers.join(","), // CSV headers
  //       ...exportData.map((row) =>
  //         headers
  //           .map((h) => `"${String(row[h] ?? "").replace(/"/g, "'")}"`)
  //           .join(",")
  //       ),
  //     ].join("\n");

  //     const csvBlob = new Blob([csvRows], {
  //       type: "text/csv;charset=utf-8;",
  //     });

  //     const fileNameBase =
  //       "Driver_Payroll_" + new Date().toISOString().slice(0, 10);

  //     const csvLink = document.createElement("a");
  //     csvLink.href = URL.createObjectURL(csvBlob);
  //     csvLink.download = `${fileNameBase}.csv`;
  //     csvLink.click();

  //     // ------------------------------
  //     // 3. EXPORT AS XLSX
  //     // ------------------------------
  //     const XLSX = require("xlsx");

  //     const worksheet = XLSX.utils.json_to_sheet(exportData);
  //     const workbook = XLSX.utils.book_new();

  //     XLSX.utils.book_append_sheet(workbook, worksheet, "Payroll_Report");

  //     XLSX.writeFile(workbook, `${fileNameBase}.xlsx`);

  //     Notify.success("Export completed successfully.");
  //   } catch (error) {
  //     console.error("EXPORT ERROR:", error);
  //     Notify.error("Export failed. Check console.");
  //   }
  // };

  // _exportPressed = async () => {
  //   try {
  //     const extra = this.state.extraParams || {};

  //     // Build URL with filters exactly like BaseTable does
  //     let params = {
  //       page_size: 99999,
  //       page: 1,
  //       pagination_type: "page",
  //       search_term: this.state.searchTerm || "",
  //       ...extra,  // <-- APPLY FILTERS
  //     };

  //     // Create export URL
  //     let exportUrl = this._addParams(this.props.endpoint, params);

  //     console.log("EXPORT URL:", exportUrl);

  //     // Fetch filtered data directly
  //     const response = await FetchHelper.get(exportUrl, false);
  //     const filteredData = response?.results || [];

  //     if (filteredData.length === 0) {
  //       Notify.error("No filtered data to export.");
  //       return;
  //     }

  //     // Flatten data for export
  //     const exportRows = filteredData.map((row) => ({
  //       Invoice: row.id || "",
  //       Driver: row.driver
  //         ? `${row.driver.user.first_name} ${row.driver.user.last_name}`
  //         : "",
  //       Type: row.type || "",
  //       Amount: row.amount || "",
  //       Date: row.created_at
  //         ? new Date(row.created_at).toLocaleString()
  //         : "",
  //     }));

  //     // ---- CSV EXPORT ----
  //     const headers = Object.keys(exportRows[0]);

  //     const csvData = [
  //       headers.join(","),
  //       ...exportRows.map((item) =>
  //         headers.map((h) => `"${(item[h] || "").toString().replace(/"/g, "'")}"`).join(",")
  //       ),
  //     ].join("\n");

  //     const csvBlob = new Blob([csvData], { type: "text/csv;charset=utf-8;" });
  //     const csvLink = document.createElement("a");
  //     csvLink.href = URL.createObjectURL(csvBlob);
  //     csvLink.download = `DriverPayments_${Date.now()}.csv`;
  //     csvLink.click();

  //     // ---- XLSX EXPORT ----
  //     const XLSX = require("xlsx");
  //     const worksheet = XLSX.utils.json_to_sheet(exportRows);
  //     const workbook = XLSX.utils.book_new();
  //     XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");
  //     XLSX.writeFile(workbook, `DriverPayments_${Date.now()}.xlsx`);

  //     Notify.success("Export completed successfully.");
  //   } catch (error) {
  //     console.error("Export error:", error);
  //     Notify.error("Failed to export filtered data.");
  //   }
  // };

  // _exportPressed = () => {
  //   const { data } = this.state;

  //   console.log("EXPORT USING FILTERED DATA:", data);

  //   if (!data || data.length === 0) {
  //     Notify.error("No filtered data to export.");
  //     return;
  //   }

  //   try {
  //     // ---------- FLATTEN OBJECTS FOR EXPORT ----------
  //     const flatten = (obj, prefix = "") =>
  //       Object.keys(obj).reduce((acc, key) => {
  //         const value = obj[key];
  //         const newKey = prefix ? `${prefix}.${key}` : key;

  //         if (value && typeof value === "object" && !Array.isArray(value)) {
  //           Object.assign(acc, flatten(value, newKey));
  //         } else {
  //           acc[newKey] = value;
  //         }
  //         return acc;
  //       }, {});

  //     const flatData = data.map((item) => flatten(item));

  //     // ---------- CSV ----------
  //     const headers = Object.keys(flatData[0]);
  //     const csvRows = [
  //       headers.join(","),
  //       ...flatData.map((row) =>
  //         headers
  //           .map((h) => `"${(row[h] ?? "").toString().replace(/"/g, "'")}"`)
  //           .join(",")
  //       ),
  //     ].join("\n");

  //     const csvBlob = new Blob([csvRows], {
  //       type: "text/csv;charset=utf-8;",
  //     });

  //     const fileName = `Filtered_Report_${Date.now()}`;

  //     const csvLink = document.createElement("a");
  //     csvLink.href = URL.createObjectURL(csvBlob);
  //     csvLink.download = `${fileName}.csv`;
  //     csvLink.click();

  //     // ---------- XLSX ----------
  //     const XLSX = require("xlsx");
  //     const worksheet = XLSX.utils.json_to_sheet(flatData);
  //     const workbook = XLSX.utils.book_new();
  //     XLSX.utils.book_append_sheet(workbook, worksheet, "FilteredData");
  //     XLSX.writeFile(workbook, `${fileName}.xlsx`);

  //     Notify.success("Filtered export completed.");
  //   } catch (err) {
  //     console.error("EXPORT ERROR:", err);
  //     Notify.error("Failed to export filtered data.");
  //   }
  // };

  _exportPressed = () => {
    console.log("BaseTable _exportPressed!");
    const { data } = this.state;

    console.log("BaseTable _exportPressed data: ", data);
    if (!data || data.length === 0) {
      Notify.error("No filtered data available to export.");
      return;
    }

    try {
      // Auto filename
      const fileNameBase = `Drivers_Payroll_Filtered_${new Date()
        .toISOString()
        .slice(0, 10)}`;

      // CSV EXPORT
      const csvHeaders = Object.keys(data[0]);
      const csvRows = [
        csvHeaders.join(","),
        ...data.map((row) =>
          csvHeaders
            .map((key) => {
              let value = row[key];
              if (typeof value === "object") value = JSON.stringify(value);
              return `"${value ?? ""}"`;
            })
            .join(",")
        ),
      ].join("\n");

      const csvBlob = new Blob([csvRows], { type: "text/csv;charset=utf-8;" });
      const csvLink = document.createElement("a");
      csvLink.href = URL.createObjectURL(csvBlob);
      csvLink.download = `${fileNameBase}.csv`;
      csvLink.click();

      // XLSX EXPORT
      const XLSX = require("xlsx");
      const worksheet = XLSX.utils.json_to_sheet(data);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Payroll");
      XLSX.writeFile(workbook, `${fileNameBase}.xlsx`);

      Notify.success("Export completed (Filtered Data Only).");
    } catch (error) {
      console.error("Export error:", error);
      Notify.error("Export failed.");
    }
  };

  _renderHeaderLeftContent() {
    let { filters } = this.state;

    return (
      <>
        <div class="col">
          <div className="input-icon">
            <input
              type="text"
              className="form-control"
              placeholder={this.props.searchPlaceholder}
              onChange={(e) => {
                this.setState(
                  {
                    searchTerm: e.target.value,
                  },
                  () => this._handleSearch()
                );
              }}
            />
            <span>
              <i className="flaticon2-search-1 text-muted"></i>
            </span>
          </div>
        </div>
        {filters &&
          filters.map((filter) => {
            return (
              <div className="col my-2 my-md-0">
                <div className="d-flex align-items-center">
                  <label className="mr-3 mb-0 d-none d-md-block">
                    {General.toTitleCase(filter.name.display)}:
                  </label>
                  <select
                    className="form-control"
                    name={filter.name.api}
                    onChange={(e) => {
                      this._handleFilterChange(e);
                    }}
                    defaultValue={this.props.searchFilter}
                  >
                    {filter.values.map((filterOptions) => {
                      return (
                        <option value={filterOptions.value || ""}>
                          {filterOptions.label}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>
            );
          })}
      </>
    );
  }

  render() {
    const { data, pagesNo, loading, totalRecords } = this.state;
    const { searchTerm } = this.props;

    const filteredData = !searchTerm
      ? data
      : data.filter((row) => {
          const q = searchTerm.toLowerCase();
          return JSON.stringify(row).toLowerCase().includes(q);
        });

    // Determine the column count dynamically for use in the SubComponent integration logic
    const columnCount = this.props.columns ? this.props.columns.length : 0;

    return (
      <Card
        title={this.props.title}
        icon={this.props.icon}
        renderToolbar={this.props.renderToolbar()}
        className={this.props.className}
        loading={loading}
        showHeader={this.props.showHeader}
        showExport={this.props.showExport}
        onExportClicked={() => this._exportPressed()}
      >
        <div style={{ overflowX: "auto" }}>
          {this.props.showFilter && this.props.showSearch && (
            <div class="row mb-7">
              <div class="col-md-12">
                <div class="dataTables_filter">
                  <div className="row">{this._renderHeaderLeftContent()}</div>
                </div>
              </div>
            </div>
          )}
          <ReactTable
            key={this.state.updated}
            ref={this.reactTable}
            manual
            data={filteredData}
            pages={pagesNo}
            totalRecords={totalRecords}
            loading={loading}
            LoadingComponent={Loading}
            onFetchData={this._fetchData.bind(this)}
            columns={this.props.columns}
            getTdProps={this.props.getTdProps}
            getTrProps={this.props.getTrProps}
            getTheadProps={this.props.getTheadProps}
            getTheadThProps={this.props.getTheadThProps}
            showPagination={this.props.showPagination}
            showPaginationTop={this.props.showPaginationTop}
            showPaginationBottom={this.props.showPaginationBottom}
            defaultSorted={this.props.defaultSorted}
            // SubComponent={this.props.SubComponent}
            // Pass column count into SubComponent for reliable colSpan calculation in the consuming component
            SubComponent={(rowInfo) => {
              if (this.props.SubComponent) {
                // Pass columnCount explicitly to help consuming component calculate colSpan
                return this.props.SubComponent({
                  ...rowInfo,
                  columnCount: columnCount,
                });
              }
              return null;
            }}
            NoDataComponent={() => {
              return (
                <div className="rt-noData">{this.props.noDataMessage}</div>
              );
            }}
            style={{
              width: "100%",
            }}
          />
        </div>
      </Card>
    );
  }
}

BaseTable.defaultProps = {
  params: {},
  extraParams: {}, // <--- ADD THIS
  label: "Search:",
  searchPlaceholder: "Search...",
  showHeader: true,
  showFilter: true,
  icon: null,
  filters: null,
  searchFilter: null,
  searchFilterName: "name",
  noDataMessage: "No documents found",
  showSearch: true,
  showPagination: true,
  showPaginationTop: false,
  showPaginationBottom: true,
  showExport: false,
  onOrdersLoaded: null, 
  getTdProps: (state, rowInfo, column, instance) => {
    return {
      style: {
        paddingLeft: 10,
      },
    };
  },
  getTrProps: (state, rowInfo, column, instance) => {
    return {
      style: {
        paddingTop: 10,
        paddingBottom: 10,
      },
    };
  },
  getTheadProps: (state, rowInfo, column, instance) => {
    return {
      style: {
        boxShadow: "0 1px 1px 0 rgba(0,0,0,0.1)",
        paddingTop: 10,
        paddingBottom: 10,
        textAlign: "left",
      },
    };
  },
  getTheadThProps: (state, rowInfo, column, instance) => {
    return {
      style: {
        textAlign: "left",
        paddingLeft: 10,
      },
    };
  },
  SubComponent: null,
  renderHeaderRightContent: () => null,
  renderToolbar: () => null,
  onLoadingChange: () => {},
};

class Loading extends React.Component {
  render() {
    return this.props.loading ? (
      <div className="-loading -active">
        <div className="-loading-inner"></div>
      </div>
    ) : null;
  }
}
