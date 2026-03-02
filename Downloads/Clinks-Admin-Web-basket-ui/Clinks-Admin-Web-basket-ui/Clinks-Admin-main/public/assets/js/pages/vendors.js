'use strict';
// Class definition
var orders = function() {
	// Private functions
	var subTableInit = function(e) {
		$('<div/>').attr('id', 'child_data_local_' + e.data.RecordID).appendTo(e.detailCell).KTDatatable({
			data: {
				type: 'local',
				source: e.data.Stores,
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
					field: 'Store',
					title: 'Store'
				}, {
					field: 'Contact',
					title: 'Contact'
				}, {
					field: 'Role',
					title: 'Role'
				}],
		});
	};
	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"RecordID":1,"VendorLogo":"molloys.png","VendorName":"Molloys","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":4,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"obriens.png","VendorName":"O Briens","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":5,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"carryout.png","VendorName":"Carry Out","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":3,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"centra.png","VendorName":"Centra","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":2,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"tesco.png","VendorName":"Tesco","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":1,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"molloys.png","VendorName":"Molloys","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":5,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"centra.png","VendorName":"Centra","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":5,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"tesco.png","VendorName":"Tesco","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":4,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"obriens.png","VendorName":"O Briens","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":3,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"carryout.png","VendorName":"Carry Out","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":3,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]},\n' +
			'{"RecordID":2,"VendorLogo":"molloys.png","VendorName":"Molloys","VendorEmail":"info@molloys.ie","Phone":"01 333 3333","Revenue":"€80,000","Rating":4,"Stores":[{"Store":"Molloys Cork, 12 Main Street, Co.Cork, Ireland, W22 WRA1", "Contact":"John Molloy", "Role":"Store Manager"},{"Store":"Molloys Dublin, 12 Green Street, Co.Dublin, Ireland, W22 WRA1", "Contact":"Tim Molloy", "Role":"Store Owner"}]}]');

		var datatable = $('#vendors').KTDatatable({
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
				input: $('#all_vendors_search_query'),
				key: 'generalSearch'
			},

			// columns definition
			columns: [
				{
					field: 'RecordID',
					title: '',
					width: 40,
					type: 'number',
					selector: false,
					textAlign: 'center',
				}, {
				 field: 'Vendor',
				 title: 'Vendor',
				 width: 250,
				 template: function(data) {
					 var number = KTUtil.getRandomInt(1, 14);
					 var user_img = 'background-image:url(\assets/media/vendors/' + data.VendorLogo + ')';

					 var output = '';
					 if (number > 2) {
						 output = '<div class="d-flex align-items-center">\
							 <div class="symbol symbol-40 flex-shrink-0">\
								 <div class="symbol-label vendor-logo" style="' + user_img + '"></div>\
							 </div>\
							 <div class="ml-2">\
								 <div class="text-dark-75 font-weight-bold line-height-sm">' + data.VendorName + '</div>\
								 <a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
								 data.VendorEmail + '</a>\
							 </div>\
						 </div>';
					 }
					 else {
						 var stateNo = KTUtil.getRandomInt(0, 7);
						 var states = [
							 'success',
							 'primary',
							 'danger',
							 'success',
							 'warning',
							 'dark',
							 'primary',
							 'info'];
						 var state = states[stateNo];

						 output = '<div class="d-flex align-items-center">\
							 <div class="symbol symbol-40 symbol-'+state+' flex-shrink-0">\
								 <div class="symbol-label">' + data.VendorName.substring(0, 1) + '</div>\
							 </div>\
							 <div class="ml-2">\
								 <div class="text-dark-75 font-weight-bold line-height-sm">' + data.VendorName + '</div>\
								 <a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
								 data.VendorEmail + '</a>\
							 </div>\
						 </div>';
					 }

					 return output;
				 },
			 }, {
				 field: 'Phone',
				 title: 'Phone No.',
				 width: 100
			 }, {
					field: 'Revenue',
					title: 'revenue'
				}, {
					field: 'Rating',
					title: 'Rating',
 				 	width: 140,
					template: function(row) {
						var rating = {
							1: {'title': '<i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star-o mr-1"></i><i class="icon-xl la la-star-o mr-1"></i><i class="icon-xl la la-star-o mr-1"></i><i class="icon-xl la la-star-o mr-1"></i>'},
							2: {'title': '<i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star-o mr-1"></i><i class="icon-xl la la-star-o mr-1"></i><i class="icon-xl la la-star-o mr-1"></i>'},
							3: {'title': '<i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star-o mr-1"></i><i class="icon-xl la la-star-o mr-1"></i>'},
							4: {'title': '<i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star-o mr-1"></i>'},
							5: {'title': '<i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i><i class="icon-xl la la-star text-primary mr-1"></i>'},
						};
						return '<span class="font-weight-bold">' + rating[row.Rating].title + '</span>';
					},
				},  {
					field: 'Actions',
					title: 'Actions',
					sortable: false,
					width: 130,
					template: function() {
						return '\
	                        <a href="single-vendor.php" class="btn btn-icon btn-sm btn-pill btn-outline-primary mr-2" data-toggle="popover" data-content="Manage Vendor">\
	                            <span class="svg-icon svg-icon-md">\
															<!--begin::Svg Icon | path:/var/www/preview.keenthemes.com/metronic/releases/2021-05-14-112058/theme/html/demo1/dist/../src/media/svg/icons/Design/Edit.svg--><svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
															    <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
															        <rect x="0" y="0" width="24" height="24"/>\
															        <path d="M8,17.9148182 L8,5.96685884 C8,5.56391781 8.16211443,5.17792052 8.44982609,4.89581508 L10.965708,2.42895648 C11.5426798,1.86322723 12.4640974,1.85620921 13.0496196,2.41308426 L15.5337377,4.77566479 C15.8314604,5.0588212 16,5.45170806 16,5.86258077 L16,17.9148182 C16,18.7432453 15.3284271,19.4148182 14.5,19.4148182 L9.5,19.4148182 C8.67157288,19.4148182 8,18.7432453 8,17.9148182 Z" fill="#000000" fill-rule="nonzero" transform="translate(12.000000, 10.707409) rotate(-135.000000) translate(-12.000000, -10.707409) "/>\
															        <rect fill="#000000" opacity="0.3" x="5" y="20" width="15" height="2" rx="1"/>\
															    </g>\
															</svg><!--end::Svg Icon--></span>\
	                        </a>\
													<div class="dropdown dropdown-inline">\
	                            <a href="javascript:;" class="btn btn-icon btn-sm btn-pill btn-outline-primary" data-toggle="dropdown">\
	                                <span class="svg-icon svg-icon-md">\
	                                    <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24px" height="24px" viewBox="0 0 24 24" version="1.1">\
	                                        <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">\
	                                            <rect x="0" y="0" width="24" height="24"/>\
	                                            <path d="M5,8.6862915 L5,5 L8.6862915,5 L11.5857864,2.10050506 L14.4852814,5 L19,5 L19,9.51471863 L21.4852814,12 L19,14.4852814 L19,19 L14.4852814,19 L11.5857864,21.8994949 L8.6862915,19 L5,19 L5,15.3137085 L1.6862915,12 L5,8.6862915 Z M12,15 C13.6568542,15 15,13.6568542 15,12 C15,10.3431458 13.6568542,9 12,9 C10.3431458,9 9,10.3431458 9,12 C9,13.6568542 10.3431458,15 12,15 Z" fill="#000000"/>\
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
	                                            <span class="navi-text">Edit Vendor</span>\
	                                        </a>\
	                                    </li>\
	                                </ul>\
	                            </div>\
	                        </div>\
	                    ';

					}
				}],
		});

		$('#all_vendors_search_status').on('change', function() {
			datatable.search($(this).val().toLowerCase(), 'Status');
		});

		$('#all_vendors_search_status').selectpicker();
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
