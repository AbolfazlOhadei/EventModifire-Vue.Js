new Vue({
    el: '#app',
    data: {
        x: 0,
        y: 0
    },
    methods: {
        MouseCoordinateViewer: function (event) {
            this.x = event.clientX;
            this.y = event.clientY;
        },
        Stop: function (event) {
            event.stopPropagation();
        },
        Prevent: function () {
            alert('Prevent');
        },
        Capture1: function () {
            alert('Capture 1');
        },
        Capture2: function () {
            alert('Capture 2');
        },
        Once: function () {
            alert('Once');
        },
        alert: function () {
            alert('Key Modifiers');
        }
    }
});