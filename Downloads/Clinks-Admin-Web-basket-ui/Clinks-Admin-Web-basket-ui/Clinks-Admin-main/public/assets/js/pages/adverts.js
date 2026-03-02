'use strict';
// Class definition
var adverts = function() {

	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"AdvertName":"Bank Holiday Beers!","Link":"Category - Beers","DateStart":"12 Feb 2021 - 09:00","DateEnd":"13 Feb 2021 - 09:00","Location":"Cork"},\n' +
			'{"AdvertName":"Bank Holiday Beers!","Link":"Category - Beers","DateStart":"12 Feb 2021 - 09:00","DateEnd":"13 Feb 2021 - 09:00","Location":"Cork"}]');

		var datatable = $('#adverts').KTDatatable({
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
				input: $('#all_adverts_search_query'),
				key: 'generalSearch'
			},

			// columns definition
			columns: [
				{
				 field: 'Advert',
				 title: 'Advert',
				 width: 180,
				 template: function(data) {
					 var number = KTUtil.getRandomInt(1, 1);
					 var user_img = 'background-image:url(\assets/media/adverts/advert_' + number + '.jpeg)';

					 var output = '';
					 if (number > 0) {
						 output = '<div class="d-flex align-items-center">\
							 <div class="symbol symbol-40 flex-shrink-0">\
								 <div class="symbol-label vendor-logo" style="' + user_img + '; background-size: cover!important;"></div>\
							 </div>\
							 <div class="ml-2">\
								 <div class="text-dark-75 font-weight-bold line-height-sm">' + data.AdvertName + '</div>\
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
								 <div class="symbol-label">' + data.AdvertName.substring(0, 1) + '</div>\
							 </div>\
							 <div class="ml-2">\
								 <div class="text-dark-75 font-weight-bold line-height-sm">' + data.AdvertName + '</div>\
							 </div>\
						 </div>';
					 }

					 return output;
				 },
			 }, {
				 field: 'Link',
				 title: 'Link',
			 }, {
 					field: 'Location',
 					title: 'Location',
 				  width: 70,
 				}, {
 					field: 'DateStart',
 					title: 'Commencing'
 				}, {
 					field: 'DateEnd',
 					title: 'Ending'
 				}, {
					field: 'Actions',
					title: 'Actions',
					sortable: false,
					template: function() {
						return '\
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
	                                            <span class="navi-text">Delete Advert</span>\
	                                        </a>\
	                                    </li>\
	                                    <li class="navi-item">\
	                                        <a href="#" class="navi-link">\
	                                            <span class="navi-text">Edit Advert</span>\
	                                        </a>\
	                                    </li>\
	                                </ul>\
	                            </div>\
	                        </div>\
	                    ';

					}
				}],
		});

		$('#all_adverts_search_status').on('change', function() {
			datatable.search($(this).val().toLowerCase(), 'Status');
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
	adverts.init();
});
