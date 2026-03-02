"use strict";

// Shared Colors Definition
const primary = '#C63030';
const success = '#1BC5BD';
const info = '#8950FC';
const warning = '#FFA800';
const danger = '#F64E60';

// Class definition
function generateBubbleData(baseval, count, yrange) {
    var i = 0;
    var series = [];
    while (i < count) {
      var x = Math.floor(Math.random() * (750 - 1 + 1)) + 1;;
      var y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;
      var z = Math.floor(Math.random() * (75 - 15 + 1)) + 15;

      series.push([x, y, z]);
      baseval += 86400000;
      i++;
    }
    return series;
  }

function generateData(count, yrange) {
    var i = 0;
    var series = [];
    while (i < count) {
        var x = 'w' + (i + 1).toString();
        var y = Math.floor(Math.random() * (yrange.max - yrange.min + 1)) + yrange.min;

        series.push({
            x: x,
            y: y
        });
        i++;
    }
    return series;
}

var KTApexChartsDemo = function () {
	// Private functions

	var sales_chart = function () {
		const apexChart = "#peak-sales";
		var options = {
			series: [{
				name: 'Cork',
				data: [31, 40, 28, 51, 42, 109, 100]
			}, {
				name: 'Dublin',
				data: [11, 32, 45, 32, 34, 52, 41]
			}],
			chart: {
				height: 350,
				type: 'area'
			},
			dataLabels: {
				enabled: false
			},
			stroke: {
				curve: 'smooth'
			},
			xaxis: {
				type: 'datetime',
				categories: ["2021-09-19T18:00:00.000Z", "2021-09-19T19:00:00.000Z", "2021-09-19T20:00:00.000Z", "2021-09-19T21:00:00.000Z", "2021-09-19T22:00:00.000Z"]
			},
			tooltip: {
				x: {
					format: 'dd/MM/yy HH:mm'
				},
			},
			colors: [primary, success]
		};

		var chart = new ApexCharts(document.querySelector(apexChart), options);
		chart.render();
	}

  var _demo2 = function () {
		const apexChart = "#chart_2";
		var options = {
			series: [{
				name: 'Cork',
				data: [31, 40, 28, 51, 42, 109, 100]
			}, {
				name: 'Dublin',
				data: [11, 32, 45, 32, 34, 52, 41]
			}],
			chart: {
				height: 350,
				type: 'area'
			},
			dataLabels: {
				enabled: false
			},
			stroke: {
				curve: 'smooth'
			},
			xaxis: {
				type: 'datetime',
				categories: ["2018-09-19T00:00:00.000Z", "2018-09-19T01:30:00.000Z", "2018-09-19T02:30:00.000Z", "2018-09-19T03:30:00.000Z", "2018-09-19T04:30:00.000Z", "2018-09-19T05:30:00.000Z", "2018-09-19T06:30:00.000Z"]
			},
			tooltip: {
				x: {
					format: 'dd/MM/yy HH:mm'
				},
			},
			colors: [primary, success]
		};

		var chart = new ApexCharts(document.querySelector(apexChart), options);
		chart.render();
	}


	var _projectedsales = function () {
		const apexChart = "#projected_sales";
		var options = {
			series: [{
				name: 'Amount of Sales',
				data: [31, 40, 28, 51, 42, 109, 100]
			},
      {
				name: 'Value of Sales',
				data: [51, 100, 134, 451, 322, 455, 203]
			}



		],
			chart: {
				height: 350,
				type: 'area'
			},
			dataLabels: {
				enabled: false
			},
			stroke: {
				curve: 'smooth'
			},
			xaxis: {
				type: 'datetime',
				categories: ["2021-09-19T13:00:00.000Z", "2021-09-19T14:30:00.000Z", "2021-09-19T15:30:00.000Z", "2021-09-19T16:30:00.000Z", "2021-09-19T17:30:00.000Z", "2021-09-19T18:30:00.000Z", "2021-09-19T19:30:00.000Z"]
			},
			tooltip: {
				x: {
					format: 'dd/MM/yy HH:mm'
				},
			},
			colors: [primary, success, danger, warning]
		};

		var chart = new ApexCharts(document.querySelector(apexChart), options);
		chart.render();
	}



	return {
		// public functions
		init: function () {
			sales_chart();
			_projectedsales();
      _demo2();
		}
	};
}();

jQuery(document).ready(function () {
	KTApexChartsDemo.init();
});
