'use strict';
// Class definition
var menuTable = function() {
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"ID":"01","productImg":"smithwicks.png","MenuItemTitle":"4pk Smithwicks 500ML","ItemDescription":"4 500ml cans of Smithwicks. "},\n' +
			'{"ID":"02","productImg":"smirnoff.png","MenuItemTitle":"Smirnoff Vodka 750ML","ItemDescription":"A glass 750ML bottle of Smirnoff Vodka "},\n' +
			'{"ID":"03","productImg":"heineken.jpeg","MenuItemTitle":"4pk Heineken 500ML","ItemDescription":"4 500ml cans of Heineken. "},\n' +
			'{"ID":"02","productImg":"smithwicks.png","MenuItemTitle":"4pk Smithwicks 500ML","ItemDescription":"4 500ml cans of Smithwicks. "},\n' +
			'{"ID":"02","productImg":"smirnoff.png","MenuItemTitle":"Smirnoff Vodka 750ML","ItemDescription":"A glass 750ML bottle of Smirnoff Vodka "},\n' +
			'{"ID":"02","productImg":"heineken.jpeg","MenuItemTitle":"4pk Heineken 500ML","ItemDescription":"4 500ml cans of Heineken. "},\n' +
			'{"ID":"02","productImg":"smithwicks.png","MenuItemTitle":"4pk Smithwicks 500ML","ItemDescription":"4 500ml cans of Smithwicks. "},\n' +
			'{"ID":"02","productImg":"smirnoff.png","MenuItemTitle":"Smirnoff Vodka 750ML","ItemDescription":"A glass 750ML bottle of Smirnoff Vodka "},\n' +
			'{"ID":"02","productImg":"heineken.jpeg","MenuItemTitle":"4pk Heineken 500ML","ItemDescription":"4 500ml cans of Heineken. "},\n' +
			'{"ID":"02","productImg":"smithwicks.png","MenuItemTitle":"4pk Smithwicks 500ML","ItemDescription":"4 500ml cans of Smithwicks. "},\n' +
			'{"ID":"02","productImg":"smirnoff.png","MenuItemTitle":"Smirnoff Vodka 750ML","ItemDescription":"A glass 750ML bottle of Smirnoff Vodka "}]');

		var datatable = $('#menu').KTDatatable({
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
				input: $('#all_menu_search_query'),
				key: 'generalSearch'
			},

			// columns definition
			columns: [
				{
				 field: 'MenuItem',
				 title: '',
				 autoHide: false,
				 template: function(data) {
					 var user_img = 'background-image:url(\assets/media/products/' + data.productImg + ')';

					 var output = '<div class="d-flex align-items-center">\
						 <div class="symbol symbol-40 flex-shrink-0">\
							 <div class="symbol-label" style="' + user_img + '"></div>\
						 </div>\
						 <div class="ml-2">\
							 <div class="text-dark-75 font-weight-bold line-height-sm">' + data.MenuItemTitle + '</div>\
							 <a href="#" class="font-size-sm text-dark-50 text-hover-primary">' +
							 data.ItemDescription + '</a>\
						 </div>\
					 </div>';

					 return output;
				 },
			 }, {
					field: 'Actions',
					title: '',
					sortable: false,
					textAlign: 'right',
					template: function() {
						return '\
	                        <a href="javascript:;" class="btn btn-sm btn-rounded btn-outline-primary mr-2 w-xs-100" data-toggle="modal" data-target="#editLibraryMenu">Edit</a>\
													<a href="javascript:;" class="btn btn-sm btn-rounded btn-outline-primary remove-menu-item w-xs-100">Remove</a>\
	                    ';

					}
				}],
		});

		$('#all_menu_search_status').selectpicker();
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
	menuTable.init();
});
