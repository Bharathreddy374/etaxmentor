"use strict";

var KTCalendarListView = function() {

    return {
        //main function to initiate the module
        init: function() {
            var todayDate = moment().startOf('day');
            var YM = todayDate.format('YYYY-MM');
            var YESTERDAY = todayDate.clone().subtract(1, 'day').format('YYYY-MM-DD');
            var TODAY = todayDate.format('YYYY-MM-DD');
            var TOMORROW = todayDate.clone().add(1, 'day').format('YYYY-MM-DD');

            var calendarEl = document.getElementById('kt_calendar');
            var calendar = new FullCalendar.Calendar(calendarEl, {
                plugins: [ 'interaction', 'dayGrid', 'timeGrid', 'list' ],

                isRTL: KTUtil.isRTL(),
                header: {
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
                },

                height: 800,
                contentHeight: 750,
                aspectRatio: 3,  // see: https://fullcalendar.io/docs/aspectRatio

                views: {
                    dayGridMonth: { buttonText: 'month' },
                    timeGridWeek: { buttonText: 'week' },
                    timeGridDay: { buttonText: 'day' },
                    listDay: { buttonText: 'list' },
                    listWeek: { buttonText: 'list' }
                },

                defaultView: 'listWeek',
                defaultDate: TODAY,

                editable: true,
                eventLimit: true, // allow "more" link when too many events
                navLinks: true,
                events: [
                    {
                        title: 'May Open / Close',
                        description: 'User: All Users',
                        daysOfWeek: [ '1' ],
                        startTime: '10:45:00',
                        className: "fc-event-solid-warning fc-event-primary"
                    },
                    {
                        title: 'Must Open',
                        description: 'User: Gardener',
                        daysOfWeek: [ '1' ],
                        startTime: '12:30:00',
                        className: "fc-event-solid-danger fc-event-primary"
                    },
                    {
                        title: 'Must Close',
                        description: 'All Users',
                        daysOfWeek: [ '1' ],
                        startTime: '13:30:00',
                        className: "fc-event-solid-danger fc-event-primary"
                    },
                    {
                        title: 'May Open / Close',
                        description: 'All Users',
                        daysOfWeek: [ '2' ],
                        startTime: '10:00:00',
                        className: "fc-event-solid-warning fc-event-primary"
                    },
                    {
                        title: 'May Open / Close',
                        description: 'All Users',
                        daysOfWeek: [ '2' ],
                        startTime: '14:00:00',
                        className: "fc-event-solid-warning fc-event-primary"
                    },
                    {
                        title: 'Must Close',
                        description: 'Sam White',
                        daysOfWeek: [ '3' ],
                        startTime: '09:00:00',
                        className: "fc-event-solid-danger fc-event-primary"
                    },
                    {
                        title: 'Must Open',
                        description: 'Sam White',
                        daysOfWeek: [ '3' ],
                        startTime: '15:00:00',
                        className: "fc-event-solid-danger fc-event-primary"
                    },
                    {
                        title: 'May Open / Close',
                        description: 'Cleaner',
                        daysOfWeek: [ '4' ],
                        startTime: '11:00:00',
                        className: "fc-event-solid-warning fc-event-primary"
                    },
                    {
                        title: 'Must Open',
                        description: 'Sam White',
                        daysOfWeek: [ '4' ],
                        startTime: '16:00:00',
                        className: "fc-event-solid-danger fc-event-primary"
                    },
                ],

                eventRender: function(info, event, element) {
                    var element = $(info.el);
                    if (info.event.extendedProps && info.event.extendedProps.description) {
                        if (element.hasClass('fc-day-grid-event')) {
                            element.data('content', info.event.extendedProps.description);
                            element.data('placement', 'top');
                            KTApp.initPopover(element);
                        } else if (element.hasClass('fc-time-grid-event')) {
                            element.find('.fc-title').append('<div class="fc-description">' + info.event.extendedProps.description + '</div>');
                        } else if (element.find('.fc-list-item-title').lenght !== 0) {
                            element.find('.fc-list-item-title').append('<div class="fc-description">' + info.event.extendedProps.description + '</div><a href="javascript:;" class="font-size-xs pull-right">Remove Event</a>');

                        }
                    }
                }
            });

            calendar.render();
        }
    };
}();

jQuery(document).ready(function() {
    KTCalendarListView.init();
});
