"use strict";
// Class definition
var users = (function () {
  // demo initializer
  var mainTableInit = function () {
    var dataJSONArray = JSON.parse(
      '[{"UserName":"Hassan Khan","UserEmail":"hassan@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":2,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":2,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":2,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"},\n' +
        '{"UserName":"John Quigley","UserEmail":"tim@gmail.com","Phone":"0857233322","LastOrder":"12 Aug 2021 - 18:00","Status":1,"Deliveries":"30"}]'
    );

    var datatable = $("#users").KTDatatable({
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
        input: $("#all_users_search_query"),
        key: "generalSearch",
      },

      // columns definition
      columns: [
        {
          field: "User",
          title: "User",
          width: 200,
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
                data.UserName +
                '</div>\
								 <a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
                data.UserEmail +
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
                data.UserName.substring(0, 1) +
                '</div>\
							 </div>\
							 <div class="ml-2">\
								 <div class="text-dark-75 font-weight-bold line-height-sm">' +
                data.UserName +
                '</div>\
								 <a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
                data.UserEmail +
                "</a>\
							 </div>\
						 </div>";
            }

            return output;
          },
        },
        {
          field: "Phone",
          title: "Phone Number",
        },
        {
          field: "Deliveries",
          title: "Orders",
          width: 80,
        },
        {
          field: "LastOrder",
          title: "Last Order",
        },
        {
          field: "Actions",
          title: "Actions",
          sortable: false,
          template: function () {
            return '\
	                        <a href="single-user.php" class="btn btn-icon btn-sm btn-pill btn-outline-primary mr-2" data-toggle="popover" data-content="Manage User">\
	                            <span class="svg-icon svg-icon-md">\
															<!--begin::Svg Icon | path:/var/www/preview.keenthemes.com/metronic/releases/2021-05-14-112058/theme/html/demo1/dist/../src/media/svg/icons/Design/Edit.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
															    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
															        <rect x="0" y="0" width="24" height="24"/>\
															        <path d="M8,17.9148182 L8,5.96685884 C8,5.56391781 8.16211443,5.17792052 8.44982609,4.89581508 L10.965708,2.42895648 C11.5426798,1.86322723 12.4640974,1.85620921 13.0496196,2.41308426 L15.5337377,4.77566479 C15.8314604,5.0588212 16,5.45170806 16,5.86258077 L16,17.9148182 C16,18.7432453 15.3284271,19.4148182 14.5,19.4148182 L9.5,19.4148182 C8.67157288,19.4148182 8,18.7432453 8,17.9148182 Z" fill="#FF5E8A" fill-rule="nonzero" transform="translate(12.000000, 10.707409) rotate(-135.000000) translate(-12.000000, -10.707409) "/>\
															        <rect fill="#FF5E8A" opacity="0.3" x="5" y="20" width="15" height="2" rx="1"/>\
															    </g>\
															</svg><!--end::Svg Icon--></span>\
	                        </a>\
	                    ';
          },
        },
      ],
    });

    $("#all_users_search_status").on("change", function () {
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
  users.init();
});
