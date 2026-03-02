"use strict";
// Class definition
var drivers = (function () {
  // demo initializer
  var mainTableInit = function () {
    var dataJSONArray = JSON.parse(
      '[{"DriverName":"John Quigley","DriverEmail":"john@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":3},\n' +
        '{"DriverName":"Patrick Walshe","DriverEmail":"patrick@gmail.com","Licence":2,"Vehicle":2,"Registration":"-","Location":"Cork","Deliveries":"30","Rating":3},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":3,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":2},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":3},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":4},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":5},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":5},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":5},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":4},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":1},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":5},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":4},\n' +
        '{"DriverName":"John Quigley","DriverEmail":"tim@gmail.com","Licence":1,"Vehicle":1,"Registration":"202 KE 1234","Location":"Cork","Deliveries":"30","Rating":3}]'
    );

    var datatable = $("#drivers").KTDatatable({
      // datasource definition
      data: {
        type: "local",
        source: dataJSONArray,
        pageSize: 10, // display 20 records per page
      },

      // layout definition
      layout: {
        scroll: false,
        height: null,
        footer: false,
      },

      sortable: true,

      filterable: false,

      pagination: true,

      search: {
        input: $("#all_drivers_search_query"),
        key: "generalSearch",
      },

      // columns definition
      columns: [
        {
          field: "Driver",
          title: "Driver",
          width: 150,
          template: function (data) {
            var number = KTUtil.getRandomInt(1, 25);
            var user_img =
              "background-image:url(assets/media/users/300_" + number + ".jpg)";

            var output = "";
            if (number > 8) {
              output =
                '<div class="d-flex align-items-center">\
							 <div class="symbol symbol-40 flex-shrink-0">\
								 <div class="symbol-label vendor-logo" style="' +
                user_img +
                '"></div>\
							 </div>\
							 <div class="ml-2">\
								 <div class="text-dark-75 font-weight-bold line-height-sm">' +
                data.DriverName +
                '</div>\
								 <a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
                data.DriverEmail +
                "</a>\
							 </div>\
						 </div>";
            } else {
              var stateNo = KTUtil.getRandomInt(0, 7);
              var states = [
                "success",
                "primary",
                "danger",
                "success",
                "warning",
                "dark",
                "primary",
                "info",
              ];
              var state = states[stateNo];

              output =
                '<div class="d-flex align-items-center">\
							 <div class="symbol symbol-40 symbol-' +
                state +
                ' flex-shrink-0">\
								 <div class="symbol-label">' +
                data.DriverName.substring(0, 1) +
                '</div>\
							 </div>\
							 <div class="ml-2">\
								 <div class="text-dark-75 font-weight-bold line-height-sm">' +
                data.DriverName +
                '</div>\
								 <a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
                data.DriverEmail +
                "</a>\
							 </div>\
						 </div>";
            }

            return output;
          },
        },
        {
          field: "Licence",
          title: "Licence",
          width: 60,
          template: function (row) {
            var licence = {
              1: {
                title:
                  '<a href="https://www.laoistoday.ie/wp-content/uploads/2020/04/Driver-Licence.jpg" target="_blank"><i class="icon-xl la la-download text-primary mr-1"></i></a>',
              },
              2: { title: "-" },
            };
            return (
              '<span class="font-weight-bold">' +
              licence[row.Licence].title +
              "</span>"
            );
          },
        },
        {
          field: "Vehicle",
          title: "Vehicle",
          width: 60,
          template: function (row) {
            var vehicle = {
              1: { title: "Car" },
              2: { title: "Bicycle" },
              3: { title: "Scooter" },
            };
            return (
              '<span class="font-weight-bold">' +
              vehicle[row.Vehicle].title +
              "</span>"
            );
          },
        },
        {
          field: "Registration",
          title: "Registration",
        },
        {
          field: "Location",
          title: "Location",
          width: 70,
        },
        {
          field: "Deliveries",
          title: "Deliveries",
        },
        {
          field: "Actions",
          title: "Actions",
          sortable: false,
          template: function () {
            return '\
	                        <a href="single-driver.php" class="btn btn-icon btn-sm btn-pill btn-outline-primary mr-2" data-toggle="popover" data-content="Manage Driver">\
	                            <span class="svg-icon svg-icon-md">\
															<!--begin::Svg Icon | path:/var/www/preview.keenthemes.com/metronic/releases/2021-05-14-112058/theme/html/demo1/dist/../src/media/svg/icons/Design/Edit.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
															    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
															        <rect x="0" y="0" width="24" height="24"/>\
															        <path d="M8,17.9148182 L8,5.96685884 C8,5.56391781 8.16211443,5.17792052 8.44982609,4.89581508 L10.965708,2.42895648 C11.5426798,1.86322723 12.4640974,1.85620921 13.0496196,2.41308426 L15.5337377,4.77566479 C15.8314604,5.0588212 16,5.45170806 16,5.86258077 L16,17.9148182 C16,18.7432453 15.3284271,19.4148182 14.5,19.4148182 L9.5,19.4148182 C8.67157288,19.4148182 8,18.7432453 8,17.9148182 Z" fill="#FF5E8A" fill-rule="nonzero" transform="translate(12.000000, 10.707409) rotate(-135.000000) translate(-12.000000, -10.707409) "/>\
															        <rect fill="#FF5E8A" opacity="0.3" x="5" y="20" width="15" height="2" rx="1"/>\
															    </g>\
															</svg><!--end::Svg Icon--></span>\
	                        </a>\
													<div class="dropdown dropdown-inline">\
	                            <a href="javascript:;" class="btn btn-icon btn-sm btn-pill btn-outline-primary" data-toggle="dropdown">\
	                                <span class="svg-icon svg-icon-md">\
	                                    <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
	                                        <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
	                                            <rect x="0" y="0" width="24" height="24"/>\
	                                            <path d="M5,8.6862915 L5,5 L8.6862915,5 L11.5857864,2.10050506 L14.4852814,5 L19,5 L19,9.51471863 L21.4852814,12 L19,14.4852814 L19,19 L14.4852814,19 L11.5857864,21.8994949 L8.6862915,19 L5,19 L5,15.3137085 L1.6862915,12 L5,8.6862915 Z M12,15 C13.6568542,15 15,13.6568542 15,12 C15,10.3431458 13.6568542,9 12,9 C10.3431458,9 9,10.3431458 9,12 C9,13.6568542 10.3431458,15 12,15 Z" fill="#FF5E8A"/>\
	                                        </g>\
	                                    </svg>\
	                                </span>\
	                            </a>\
	                            <div class="dropdown-menu dropdown-menu-sm dropdown-menu-right">\
	                                <ul class="navi flex-column navi-hover py-2">\
	                                    <li class="navi-header font-weight-bolder text-uppercase font-size-xs text-primary pb-2">\
	                                        Choose an action:\
	                                    </li>\
	                                    <li class="navi-item">\
	                                        <a href="javascript:;" class="navi-link accountPaused">\
	                                            <span class="navi-text">Pause Account</span>\
	                                        </a>\
	                                    </li>\
	                                    <li class="navi-item">\
	                                        <a href="#" class="navi-link">\
	                                            <span class="navi-text">Edit Driver</span>\
	                                        </a>\
	                                    </li>\
	                                </ul>\
	                            </div>\
	                        </div>\
	                    ';
          },
        },
      ],
    });

    $("#all_drivers_search_status").on("change", function () {
      datatable.search($(this).val().toLowerCase(), "Status");
    });
  };

  return {
    // Public functions
    init: function () {
      // init dmeo
      mainTableInit();
    },
  };
})();

jQuery(document).ready(function () {
  drivers.init();
});
