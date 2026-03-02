'use strict';
// Class definition
var complaints = function() {
	// Private functions
	var subTableInit = function(e) {
		$('<div/>').attr('id', 'child_data_local_' + e.data.RecordID).appendTo(e.detailCell).KTDatatable({
			data: {
				type: 'local',
				source: e.data.Products,
				pageSize: 5,
			},

			// layout definition
			layout: {
				scroll: true,
				height: 400,
				footer: false,
			},

			sortable: true,
			pagination: false,

			// columns definition
			columns: [
				{
					field: 'Product',
					title: 'Product'
				}, {
					field: 'Quantity',
					title: 'Quantity'
				}, {
					field: 'Price',
					title: 'Price'
				}],
		});
	};
	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"Invoice":"012433","InvoiceNo":"012433","Customer":"Conor Redmond","Amount":"€30.00","Status":1,"Vendor":"Molloys Cork","Driver":"Bartholomew Greene","Complaint":"Items Damaged","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012435","InvoiceNo":"012433","Customer":"Conor Redmond","Amount":"€30.00","Status":2,"Vendor":"Molloys Cork","Driver":"Bartholomew Greene","Complaint":"Items Damaged","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]}]');

		var datatable = $('#new-complaints').KTDatatable({
			// datasource definition
			data: {
				type: 'local',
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

			detail: {
				title: 'Load sub table',
				content: subTableInit,
			},

			search: {
				input: $('#all_complaints_search_query'),
				key: 'generalSearch'
			},

			// columns definition
			columns: [
				 {
					field: 'Invoice',
					title: '',
					width: 10
				}, {
				 field: 'InvoiceNo',
				 title: 'Order No.',
				 width: 90
			 }, {
				 field: 'Amount',
				 title: 'Value',
				 width: 80
			 }, {
 					field: 'Customer',
 					title: 'Customer',
 				}, {
  					field: 'Vendor',
  					title: 'Vendor',
  			}, {
  					field: 'Driver',
  					title: 'Driver',
  			}, {
  					field: 'Complaint',
  					title: 'Complaint',
  			}, {
					field: 'Status',
					title: 'Requested',
 				 	width: 120,
					template: function(row) {
						var status = {
							1: {'title': 'Store Credit', 'class': ' label-light-info'},
							2: {'title': 'Cash Refund', 'class': ' label-light-warning'},
						};
						return '<span class="label w-100 font-weight-bold label-lg ' + status[row.Status].class + ' label-inline">' + status[row.Status].title + '</span>';
					},
				}, {
					field: 'Actions',
					title: 'Actions',
					sortable: false,
					width: 130,
					template: function() {
						return '\
						<a href="https://i.stack.imgur.com/bvrUm.jpg" target="_blank" class="btn btn-icon btn-sm btn-pill btn-outline-primary mr-2" data-toggle="popover" data-content="Open Image">\
								<span class="svg-icon svg-icon-md">\
								<!--begin::Svg Icon | path:/var/www/preview.keenthemes.com/metronic/releases/2021-05-14-112058/theme/html/demo1/dist/../src/media/svg/icons/Design/Image.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
								    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
								        <polygon points="0 0 24 0 24 24 0 24"/>\
								        <path d="M6,5 L18,5 C19.6568542,5 21,6.34314575 21,8 L21,17 C21,18.6568542 19.6568542,20 18,20 L6,20 C4.34314575,20 3,18.6568542 3,17 L3,8 C3,6.34314575 4.34314575,5 6,5 Z M5,17 L14,17 L9.5,11 L5,17 Z M16,14 C17.6568542,14 19,12.6568542 19,11 C19,9.34314575 17.6568542,8 16,8 C14.3431458,8 13,9.34314575 13,11 C13,12.6568542 14.3431458,14 16,14 Z" fill="#FF5E8A"/>\
								    </g>\
								</svg><!--end::Svg Icon--></span>\
						</a>\
						<a href="javascript:;" class="btn btn-icon btn-sm btn-pill btn-outline-primary mr-2" data-toggle="modal" data-target="#complaint-details">\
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
	                                        <a href="#" class="navi-link">\
	                                            <span class="navi-text">Refund Customer</span>\
	                                        </a>\
	                                    </li>\
	                                    <li class="navi-item">\
	                                        <a href="#" class="navi-link">\
	                                            <span class="navi-text">Dismiss Claim</span>\
	                                        </a>\
	                                    </li>\
	                                </ul>\
	                            </div>\
	                        </div>\
	                    ';

					}
				}],
		});

	};


	return {
		// Public functions
		init: function() {
			// init dmeo
			mainTableInit();
		},
	};
}();

jQuery(document).ready(function() {
	complaints.init();
});
