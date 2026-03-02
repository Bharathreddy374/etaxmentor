"use strict";

// Class definition
var KTSweetAlert2 = function () {
	var _init = function () {
		// Sweetalert Payment Success

		$('.vendorAccepted').click(function (e) {
			Swal.fire({
				icon: 'success',
				title: 'Vendor has been accepted. They will be sent an email now',
				showConfirmButton: false,
				timer: 1500
			});
		});

		$('.vendorRejected').click(function (e) {
			Swal.fire({
				icon: 'warning',
				title: 'Vendor has been rejected. They will be sent an email now',
				showConfirmButton: false,
				timer: 1500
			});
		});

	$('.driverAccepted').click(function (e) {
		Swal.fire({
			icon: 'success',
			title: 'Driver has been accepted. They will be sent an email now',
			showConfirmButton: false,
			timer: 1500
		});
	});

	$('.driverRejected').click(function (e) {
		Swal.fire({
			icon: 'warning',
			title: 'Driver has been rejected. They will be sent an email now',
			showConfirmButton: false,
			timer: 1500
		});
	});

	$('.refundGranted').click(function (e) {
		Swal.fire({
			icon: 'success',
			title: 'The refund request has been granted',
			showConfirmButton: false,
			timer: 1500
		});
	});


	$('.accountPaused').click(function (e) {
		Swal.fire({
			title: 'Are you sure?',
			text: "The account holder will not have access until you unpause",
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: 'Yes, pause it!'
		}).then(function (result) {
			if (result.value) {
				Swal.fire(
					'Account Paued!',
					'The account has been suspended.',
					'success'
				)
			}
		});
	});


};

	return {
		// Init
		init: function () {
			_init();
		},
	};
}();

// Class Initialization
jQuery(document).ready(function () {
	KTSweetAlert2.init();
});
