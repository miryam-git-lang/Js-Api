$("#FetchDay").click(function () {
    $.ajax({
        url: "http://api.aladhan.com/v1/timings?latitude=40.4093&longitude=49.8671&method=2",
        type: "GET",
        success: function (data) {

            let html = "";
            const item = data.data;

            html += "<div class = 'timings'>";
            html += "<h3>" + item.date.readable + "</h3>";
            html += "<p>Fajr: " + item.timings.Fajr + "</p>";
            html += "<p>Dhuhr: " + item.timings.Dhuhr + "</p>";
            html += "<p>Asr: " + item.timings.Asr + "</p>";
            html += "<p>Maghrib: " + item.timings.Maghrib + "</p>";
            html += "<p>Isha: " + item.timings.Isha + "</p>";
            html += "</div>";
            $("#data-container").html(html);
        }
    })
})

$("#FetchMonth").click(function () {
    $.ajax({
        url: "http://api.aladhan.com/v1/calendar?latitude=40.4093&longitude=49.8671&method=2",
        type: "GET",
        success: function (data) {

            let html = "";

            data.data.forEach(function (item) {
                html += "<div class = 'timings'>"
                html += "<h3>" + item.date.readable + "</h3>"
                html += "<p>Fajr: " + item.timings.Fajr + "</p>"
                html += "<p>Dhuhr: " + item.timings.Dhuhr + "</p>"
                html += "<p>Asr: " + item.timings.Asr + "</p>"
                html += "<p>Maghrib: " + item.timings.Maghrib + "</p>"
                html += "<p>Isha: " + item.timings.Isha + "</p>"
                html += "</div>";
            });
            $("#data-container").html(html);
        }
    })
})  