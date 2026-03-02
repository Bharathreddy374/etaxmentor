import React, { Component } from "react";
import { withRouter } from "react-router-dom";
import ManageStaffTable from "./components/tables/manage-staff/ManageStaffTable";

class ManageVendorStaff extends Component {
  render() {
    // Extract vendorId and venueId from URL params or props
    const { match } = this.props;
    const vendorId = match?.params?.vendorId;
    const venueId = match?.params?.venueId;

    return (
      <div className="d-flex flex-column-fluid">
        <div className="container">
          {/* Breadcrumb */}
          <div className="row">
            <div className="col-12">
              <div className="card card-custom gutter-b">
                <div className="card-body d-flex align-items-center py-5 justify-content-between flex-wrap">
                  <div className="d-flex align-items-center mr-2 py-2">
                    <h3 className="font-weight-bold mb-0 mr-10">
                      Staff Management
                    </h3>
                  </div>
                  <div className="d-flex align-items-center py-2">
                    <a
                      href="/manage-vendors"
                      className="btn btn-light-primary font-weight-bold btn-sm mr-3"
                    >
                      <i className="la la-arrow-left"></i>
                      Back to Vendors
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Staff Table */}
          <div className="row">
            <div className="col-12">
              <ManageStaffTable vendorId={vendorId} venueId={venueId} />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default withRouter(ManageVendorStaff);
