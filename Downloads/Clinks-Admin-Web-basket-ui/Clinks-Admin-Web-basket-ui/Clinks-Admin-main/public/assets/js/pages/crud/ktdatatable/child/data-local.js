'use strict';
// Class definition
var KTDatatableChildDataLocalDemo = function() {
	// Private functions

	var subTableInit = function(e) {
		$('<div/>').attr('id', 'child_data_local_' + e.data.RecordID).appendTo(e.detailCell).KTDatatable({
			data: {
				type: 'local',
				source: e.data.Orders,
				pageSize: 5,
			},

			// layout definition
			layout: {
				scroll: true,
				height: 400,
				footer: false,
			},

			sortable: true,

			// columns definition
			columns: [
				{
					field: 'Description',
					title: 'Description'
				}],
		});
	};

	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"RecordID":1,"FullName":"Tommie Blue","CustomerEmail":"tomblue@gmail.com","Amount":"€2000","Status":1,"Views":4,"Created":"12 Feb 2020","Due":"12 Mar 2020","Paid":"19 Feb 2020","Type":1,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":2,"FullName":"John Walsh","CustomerEmail":"johnw@gmail.com","Amount":"€1700","Status":2,"Views":8,"Created":"13 Feb 2020","Due":"13 Mar 2020","Paid":"-","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":3,"FullName":"Greg Callan","CustomerEmail":"gregc@gmail.com","Amount":"€300","Status":1,"Views":7,"Created":"14 Feb 2020","Due":"14 Mar 2020","Paid":"12 Mar 2020","Type":1,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":4,"FullName":"Tara Foy","CustomerEmail":"taraf@gmail.com","Amount":"€3300","Status":1,"Views":9,"Created":"15 Feb 2020","Due":"15 Mar 2020","Paid":"06 Mar 2020","Type":1,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":5,"FullName":"Gavin Whelan","CustomerEmail":"gavg@gmail.com","Amount":"€2600","Status":2,"Views":14,"Created":"16 Feb 2020","Due":"16 Mar 2020","Paid":"-","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":6,"FullName":"Hannah Keech","CustomerEmail":"hannahk@gmail.com","Amount":"€2430","Status":2,"Views":1,"Created":"17 Feb 2020","Due":"17 Mar 2020","Paid":"-","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":7,"FullName":"Lisa White","CustomerEmail":"lisaw@gmail.com","Amount":"€1000","Status":2,"Views":3,"Created":"18 Feb 2020","Due":"18 Mar 2020","Paid":"-","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":8,"FullName":"Sarah Cole","CustomerEmail":"sarac@gmail.com","Amount":"€2000","Status":1,"Views":0,"Created":"19 Feb 2020","Due":"19 Mar 2020","Paid":"12 Mar 2020","Type":1,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":9,"FullName":"Abbey Greene","CustomerEmail":"abbeyg@gmail.com","Amount":"€2200","Status":1,"Views":3,"Created":"20 Feb 2020","Due":"20 Mar 2020","Paid":"12 Mar 2020","Type":1,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":10,"FullName":"Ted Pearse","CustomerEmail":"teddy@gmail.com","Amount":"€1700","Status":2,"Views":2,"Created":"21 Feb 2020","Due":"21 Mar 2020","Paid":"-","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":11,"FullName":"Aaron Roach","CustomerEmail":"aaronr@gmail.com","Amount":"€1320","Status":1,"Views":6,"Created":"22 Feb 2020","Due":"22 Mar 2020","Paid":"27 Feb 2020","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":12,"FullName":"Conor Corrigan","CustomerEmail":"conorc@gmail.com","Amount":"€1100","Status":1,"Views":5,"Created":"23 Feb 2020","Due":"23 Mar 2020","Paid":"12 Mar 2020","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":13,"FullName":"Cian Doyle","CustomerEmail":"ciand@gmail.com","Amount":"€1900","Status":1,"Views":4,"Created":"24 Feb 2020","Due":"24 Mar 2020","Paid":"12 Mar 2020","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":14,"FullName":"Peter Kidd","CustomerEmail":"peterk@gmail.com","Amount":"€4000","Status":2,"Views":8,"Created":"25 Feb 2020","Due":"25 Mar 2020","Paid":"-","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]},\n' +
			'{"RecordID":15,"FullName":"Amy Williams","CustomerEmail":"amyw@gmail.com","Amount":"€3200","Status":2,"Views":10,"Created":"26 Feb 2020","Due":"26 Mar 2020","Paid":"-","Type":2,"Orders":[{"Description":"This payment was made in January for x reason"}]}]');

		var datatable = $('#payment-requests').KTDatatable({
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
				input: $('#payment-requests_search_query'),
				key: 'generalSearch'
			},

			// columns definition
			columns: [
				{
					field: 'RecordID',
					title: '',
					sortable: false,
					width: 20,
					textAlign: 'center',
				}, {
					field: 'Customer',
					title: 'Customer',
					width: 160,
					template: function(data) {
						var output = '<div class="d-flex align-items-center">\
							<div class="ml-2">\
								<div class="text-dark-75 font-weight-bold line-height-sm">' + data.FullName + '</div>\
								<a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
								data.CustomerEmail + '</a>\
							</div>\
						</div>';
						return output;
					}
				}, {
					field: 'Amount',
					title: 'Amount',
					width: 70,
				}, {
					field: 'Status',
					title: 'Status',
					// callback function support for column rendering
					template: function(row) {
						var status = {
							1: {'title': 'Paid', 'class': 'label-light-primary'},
							2: {'title': 'Unpaid', 'class': ' label-light-danger'},
						};
						return '<span class="label label-lg font-weight-bold ' + status[row.Status].class + ' label-inline">' + status[row.Status].title + '</span>';
					},
				}, {
					field: 'Views',
					title: 'Views',
					width: 60
				}, {
					field: 'Created',
					title: 'Created',
				}, {
					field: 'Due',
					title: 'Due',
				}, {
					field: 'Paid',
					title: 'Paid',
				}, {
					field: 'Actions',
					width: 130,
					title: 'Actions',
					sortable: false,
					overflow: 'visible',
					template: function() {
						return '\
	                        <div class="dropdown dropdown-inline">\
													<a href="#" class="btn btn-icon btn-light btn-hover-primary btn-sm" data-toggle="popover" data-placement="top" data-content="View" title="View">\
													<span class="svg-icon svg-icon-primary"><!--begin::Svg Icon | path:/home/keenthemes/www/metronic/themes/metronic/theme/html/demo1/dist/../src/media/svg/icons/General/Visible.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
														<g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
																<rect x="0" y="0" width="24" height="24"/>\
																<path d="M3,12 C3,12 5.45454545,6 12,6 C16.9090909,6 21,12 21,12 C21,12 16.9090909,18 12,18 C5.45454545,18 3,12 3,12 Z" fill="#000000" fill-rule="nonzero" opacity="0.3"/>\
																<path d="M12,15 C10.3431458,15 9,13.6568542 9,12 C9,10.3431458 10.3431458,9 12,9 C13.6568542,9 15,10.3431458 15,12 C15,13.6568542 13.6568542,15 12,15 Z" fill="#000000" opacity="0.3"/>\
														</g>\
													</svg><!--end::Svg Icon--></span> </a>\
													<a href="#" data-container="body" data-toggle="tooltip" data-placement="top" title="Example content" class="btn btn-icon btn-light btn-hover-primary btn-sm">\
														<span class="svg-icon svg-icon-primary"><!--begin::Svg Icon | path:/home/keenthemes/www/metronic/themes/metronic/theme/html/demo1/dist/../src/media/svg/icons/Navigation/Check.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
																<g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
																		<polygon points="0 0 24 0 24 24 0 24"/>\
																		<path d="M6.26193932,17.6476484 C5.90425297,18.0684559 5.27315905,18.1196257 4.85235158,17.7619393 C4.43154411,17.404253 4.38037434,16.773159 4.73806068,16.3523516 L13.2380607,6.35235158 C13.6013618,5.92493855 14.2451015,5.87991302 14.6643638,6.25259068 L19.1643638,10.2525907 C19.5771466,10.6195087 19.6143273,11.2515811 19.2474093,11.6643638 C18.8804913,12.0771466 18.2484189,12.1143273 17.8356362,11.7474093 L14.0997854,8.42665306 L6.26193932,17.6476484 Z" fill="#000000" fill-rule="nonzero" transform="translate(11.999995, 12.000002) rotate(-180.000000) translate(-11.999995, -12.000002) "/>\
																</g>\
															</svg><!--end::Svg Icon--></span> </a>\
													<a href="#" class="btn btn-icon btn-light btn-hover-primary btn-sm" data-container="body" data-toggle="popover" data-placement="top" data-content="Delete">\
													<span class="svg-icon svg-icon-primary"><!--begin::Svg Icon | path:/home/keenthemes/www/metronic/themes/metronic/theme/html/demo1/dist/../src/media/svg/icons/Code/Error-circle.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
													    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
													        <rect x="0" y="0" width="24" height="24"/>\
													        <circle fill="#000000" opacity="0.3" cx="12" cy="12" r="10"/>\
													        <path d="M12.0355339,10.6213203 L14.863961,7.79289322 C15.2544853,7.40236893 15.8876503,7.40236893 16.2781746,7.79289322 C16.6686989,8.18341751 16.6686989,8.81658249 16.2781746,9.20710678 L13.4497475,12.0355339 L16.2781746,14.863961 C16.6686989,15.2544853 16.6686989,15.8876503 16.2781746,16.2781746 C15.8876503,16.6686989 15.2544853,16.6686989 14.863961,16.2781746 L12.0355339,13.4497475 L9.20710678,16.2781746 C8.81658249,16.6686989 8.18341751,16.6686989 7.79289322,16.2781746 C7.40236893,15.8876503 7.40236893,15.2544853 7.79289322,14.863961 L10.6213203,12.0355339 L7.79289322,9.20710678 C7.40236893,8.81658249 7.40236893,8.18341751 7.79289322,7.79289322 C8.18341751,7.40236893 8.81658249,7.40236893 9.20710678,7.79289322 L12.0355339,10.6213203 Z" fill="#000000"/>\
													    </g>\
													</svg><!--end::Svg Icon--></span> </a>\
	                    ';
					},
				}],
		});

		$('#payment-requests_search_status').on('change', function() {
			datatable.search($(this).val().toLowerCase(), 'Status');
		});

		$('#payment-requests_search_type').on('change', function() {
			datatable.search($(this).val().toLowerCase(), 'Type');
		});

		$('#payment-requests_search_status, #payment-requests_search_type').selectpicker();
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
	KTDatatableChildDataLocalDemo.init();
});
