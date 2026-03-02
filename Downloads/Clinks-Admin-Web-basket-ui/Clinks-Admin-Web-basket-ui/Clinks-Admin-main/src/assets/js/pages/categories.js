'use strict';
// Class definition
var orders = function() {
	// Private functions
	var subTableInit = function(e) {
		$('<div/>').attr('id', 'child_data_local_' + e.data.RecordID).appendTo(e.detailCell).KTDatatable({
			data: {
				type: 'local',
				source: e.data.categorySubs,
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
			    field: 'SubCategory',
			    title: 'Sub-Category'
			  }, {
			    field: 'Items',
			    title: 'Products'
			  }],
		});
	};
	// demo initializer
	var mainTableInit = function() {

		var dataJSONArray = JSON.parse(
			'[{"RecordID":"01","productImg":"smithwicks.png","MenuItemTitle":"Beer","Products":"4,000","Sales":"2,000","SalesPercent":"12","categorySubs":[{"SubCategory":"Lager", "Items":"100"},{"SubCategory":"Stout", "Items":"100"},{"SubCategory":"Craft", "Items":"100"},{"SubCategory":"Cider", "Items":"100"}]},\n' +
			'{"RecordID":"02","productImg":"smithwicks.png","MenuItemTitle":"Cider","Products":"4,000","Sales":"2,000","SalesPercent":"12","categorySubs":[{"SubCategory":"Lager", "Items":"100"},{"SubCategory":"Stout", "Items":"100"},{"SubCategory":"Craft", "Items":"100"},{"SubCategory":"Cider", "Items":"100"}]},\n' +
			'{"RecordID":"03","productImg":"smithwicks.png","MenuItemTitle":"Spirits","Products":"4,000","Sales":"2,000","SalesPercent":"12","categorySubs":[{"SubCategory":"Lager", "Items":"100"},{"SubCategory":"Stout", "Items":"100"},{"SubCategory":"Craft", "Items":"100"},{"SubCategory":"Cider", "Items":"100"}]},\n' +
			'{"RecordID":"04","productImg":"smithwicks.png","MenuItemTitle":"Wine","Products":"4,000","Sales":"2,000","SalesPercent":"12","categorySubs":[{"SubCategory":"Lager", "Items":"100"},{"SubCategory":"Stout", "Items":"100"},{"SubCategory":"Craft", "Items":"100"},{"SubCategory":"Cider", "Items":"100"}]},\n' +
			'{"RecordID":"05","productImg":"smithwicks.png","MenuItemTitle":"Extras","Products":"4,000","Sales":"2,000","SalesPercent":"12","categorySubs":[{"SubCategory":"Lager", "Items":"100"},{"SubCategory":"Stout", "Items":"100"},{"SubCategory":"Craft", "Items":"100"},{"SubCategory":"Cider", "Items":"100"}]}]');

		var datatable = $('#categories').KTDatatable({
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
				input: $('#all_category_search_query'),
				key: 'generalSearch'
			},

			// columns definition
			columns: [{
		  field: 'RecordID',
		  title: '',
		  width: 20,
		  type: 'number',
		  selector: false,
		  textAlign: 'center',
		},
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
		       </div>\
		     </div>';

		     return output;
		   },
		 }, {
		  field: 'Products',
		  title: 'Products'
		}, {
		 field: 'Sales',
		 title: 'Sales',
		 width: 100
		}, {
		    field: 'Actions',
		    title: '',
	 		  width: 60,
		    sortable: false,
		    textAlign: 'right',
		    template: function() {
		      return '\
		                    <a href="javascript:;" class="btn btn-sm btn-rounded btn-outline-primary mr-2 w-xs-100" data-toggle="modal" data-target="#editLibraryMenu">Edit</a>\
		                ';

		    }
		  }],
		});

		$('#all_category_search_status').on('change', function() {
			datatable.search($(this).val().toLowerCase(), 'Status');
		});

		$('#all_category_search_status').selectpicker();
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
