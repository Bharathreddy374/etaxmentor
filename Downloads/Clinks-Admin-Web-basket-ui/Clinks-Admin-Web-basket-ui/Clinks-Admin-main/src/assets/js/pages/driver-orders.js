'use strict';
// Class definition
var driverOrders = function() {
	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"InvoiceNo":"012433","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Notes":"The customer did not answer the door","Status":2, "OrderItems":"3"},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Notes":"-","Status":1, "OrderItems":"3"},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Notes":"-","Status":1, "OrderItems":"3"},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Notes":"The customer did not answer the door","Status":2, "OrderItems":"3"},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Notes":"-","Status":1, "OrderItems":"3"},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Notes":"-","Status":1, "OrderItems":"3"}]');

		var datatable = $('#driver-orders').KTDatatable({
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
			columns: [
				 {
				 field: 'InvoiceNo',
				 title: 'Order No.',
			 }, {
					field: 'Address',
					title: 'Delivery Address',
 				 	width: 190,
				}, {
					field: 'Status',
					title: 'ID Checked',
					template: function(row) {
						var status = {
							1: {'title': 'YES', 'class': ' label-light-success'},
							2: {'title': 'NO', 'class': ' label-light-danger'}
						};
						return '<a href="#"><span class="label w-100 font-weight-bold label-lg ' + status[row.Status].class + ' label-inline">' + status[row.Status].title + '</span></a>';
					},
				}, {
					field: 'Notes',
					title: 'Notes',
				},  {
					field: 'OrderItems',
					title: 'Items',
 				 	width: 60
				},  {
					field: 'DateTime',
					title: 'Order Date / Time'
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
	driverOrders.init();
});
