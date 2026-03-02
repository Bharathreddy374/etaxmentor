'use strict';
// Class definition
var orders = function() {
	// Private functions
	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"Invoice":"012433","InvoiceNo":"012433","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012435","InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":2, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":3, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys","VendorAddress":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Driver":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]}]');

		var datatable = $('#sales').KTDatatable({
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


			search: {
				input: $('#all_sales_search_query'),
				key: 'generalSearch'
			},

			// columns definition
			columns: [ {
				 field: 'InvoiceNo',
				 title: 'Order No.',
				 width: 80
			 }, {
					field: 'Address',
					title: 'Vendor',
 				 	width: 200,
					template: function(data) {

						var output = '<div class="d-flex align-items-center">\
								<div class="ml-0">\
									<div class="text-dark-75 font-weight-bold line-height-sm">' + data.Vendor + '</div>\
									<a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
									data.VendorAddress + '</a>\
								</div>\
							</div>';

						return output;
					},
				}, {
					field: 'Status',
					title: 'Status',
 				 	width: 140,
					template: function(row) {
						var status = {
							1: {'title': 'Awaiting Acceptance', 'class': ' label-light-warning'},
							2: {'title': 'With Driver', 'class': ' label-light-info'},
							3: {'title': 'Complete', 'class': ' label-light-success'},
							4: {'title': 'Canceled', 'class': ' label-light-danger'},
						};
						return '<span class="label w-100 font-weight-bold label-lg ' + status[row.Status].class + ' label-inline">' + status[row.Status].title + '</span>';
					},
				},  {
					field: 'Driver',
					title: 'Driver',
 				 	width: 120
				},{
					field: 'Amount',
					title: 'Cost',
 				 	width: 80
				},  {
					field: 'DateTime',
					title: 'Order Date / Time',
 				 	width: 160
				}, {
					field: 'Actions',
					title: 'Actions',
					sortable: false,
					width: 130,
					template: function() {
						return '\
	                        <a href="#" class="btn btn-icon btn-sm btn-pill btn-outline-primary mr-2" data-toggle="popover" data-content="Contact Vendor">\
	                            <span class="svg-icon svg-icon-md">\
															<!--begin::Svg Icon | path:/var/www/preview.keenthemes.com/metronic/releases/2021-05-14-112058/theme/html/demo1/dist/../src/media/svg/icons/Communication/Mail.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
														    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
														        <rect x="0" y="0" width="24" height="24"/>\
														        <path d="M5,6 L19,6 C20.1045695,6 21,6.8954305 21,8 L21,17 C21,18.1045695 20.1045695,19 19,19 L5,19 C3.8954305,19 3,18.1045695 3,17 L3,8 C3,6.8954305 3.8954305,6 5,6 Z M18.1444251,7.83964668 L12,11.1481833 L5.85557487,7.83964668 C5.4908718,7.6432681 5.03602525,7.77972206 4.83964668,8.14442513 C4.6432681,8.5091282 4.77972206,8.96397475 5.14442513,9.16035332 L11.6444251,12.6603533 C11.8664074,12.7798822 12.1335926,12.7798822 12.3555749,12.6603533 L18.8555749,9.16035332 C19.2202779,8.96397475 19.3567319,8.5091282 19.1603533,8.14442513 C18.9639747,7.77972206 18.5091282,7.6432681 18.1444251,7.83964668 Z" fill="#000000"/>\
														    </g>\
														</svg><!--end::Svg Icon--></span>\
	                        </a>\
	                    ';

					}
				}],
		});

		$('#all_sales_search_status').on('change', function() {
			datatable.search($(this).val().toLowerCase(), 'Status');
		});

		$('#all_sales_search_status').selectpicker();
		datatable.on('datatable-on-layout-updated', function() {
		KTApp.initPopovers();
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
	orders.init();
});
