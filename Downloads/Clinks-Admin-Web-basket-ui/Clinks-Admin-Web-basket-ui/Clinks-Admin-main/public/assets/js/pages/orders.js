'use strict';
// Class definition
var orders = function() {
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
			'[{"Invoice":"012433","InvoiceNo":"012433","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012435","InvoiceNo":"012435","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":2, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":3, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]},\n' +
			'{"Invoice":"012436","InvoiceNo":"012436","DateTime":"12 Feb 2019 - 18:00","Address":"3 Hillcrest, Bellingsfield, Naas, Co.Kildare, W91 WR2A","Customer":"Conor Redmond","Amount":"€30.00","Status":1, "OrderItems":"3","Products":[{"Product":"8pk 500ML Heineken", "Quantity":"1", "Price":"€12.00"},{"Product":"4pk Brew Dog Red Ale 330ML", "Quantity":"2", "Price":"€10.00"},{"Product":"1L Smirnoff Ice", "Quantity":"1", "Price":"€8.00"}]}]');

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

			detail: {
				title: 'Load sub table',
				content: subTableInit,
			},

			search: {
				input: $('#all_sales_search_query'),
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
				 width: 100
			 }, {
					field: 'Address',
					title: 'Delivery Address',
 				 	width: 190,
				}, {
 					field: 'Customer',
 					title: 'Customer Name',
 				}, {
					field: 'Status',
					title: 'Status',
 				 	width: 120,
					template: function(row) {
						var status = {
							1: {'title': 'With Driver', 'class': ' label-light-info'},
							2: {'title': 'Complete', 'class': ' label-light-success'},
							3: {'title': 'Canceled', 'class': ' label-light-danger'},
						};
						return '<span class="label w-100 font-weight-bold label-lg ' + status[row.Status].class + ' label-inline">' + status[row.Status].title + '</span>';
					},
				},  {
					field: 'OrderItems',
					title: 'Items',
 				 	width: 60
				},{
					field: 'Amount',
					title: 'Cost',
 				 	width: 80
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
	orders.init();
});
