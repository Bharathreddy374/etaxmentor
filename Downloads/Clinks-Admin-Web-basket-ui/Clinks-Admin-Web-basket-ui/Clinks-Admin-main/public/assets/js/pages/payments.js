'use strict';
// Class definition
var payments = function() {
	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"InvoiceNo":"012433","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys Cork","Amount":"€20.00","Status":2},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys Cork","Amount":"€20.00","Status":1},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys Cork","Amount":"€20.00","Status":3},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys Cork","Amount":"€20.00","Status":2},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys Cork","Amount":"€20.00","Status":2},\n' +
			'{"InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Vendor":"Molloys Cork","Amount":"€20.00","Status":2}]');

		var datatable = $('#payments').KTDatatable({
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
				 title: 'Invoice No.',
			 }, {
					field: 'Vendor',
					title: 'Vendor',
				}, {
					field: 'Status',
					title: 'Payment Details',
					template: function(row) {
						var status = {
							1: {'title': 'Vendor Service Fee', 'class': ' label-light-success'},
							2: {'title': 'Customer Order ', 'class': ' label-light-danger'},
							3: {'title': 'Cancellation', 'class': ' label-light-warning'}
						};
						return '<a href="#"><span class="label w-100 font-weight-bold label-lg ' + status[row.Status].class + ' label-inline">' + status[row.Status].title + '</span></a>';
					},
				}, {
					field: 'Amount',
					title: 'Amount',
					width: 80
				},  {
					field: 'DateTime',
					title: 'Date / Time'
				}],
		});

		$('#all_payments_search_status').on('change', function() {
			datatable.search($(this).val().toLowerCase(), 'Status');
		});

		$('#all_payments_search_status').selectpicker();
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
	payments.init();
});
