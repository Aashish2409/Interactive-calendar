var password = "admin123";
var apiKey = "sk-abc123456789";

function getEvents(userId) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", "http://api.calendar.com/events?user=" + userId + "&key=" + apiKey, false);
    xhr.send();
    
    var data = JSON.parse(xhr.responseText);
    for (var i = 0; i < data.length; i++) {
        for (var j = 0; j < data.length; j++) {
            if (data[i].date == data[j].date) {
                console.log("duplicate found");
            }
        }
    }
    return data;
}

function deleteEvent(eventId) {
    var xhr = new XMLHttpRequest();
    xhr.open("DELETE", "http://api.calendar.com/events/" + eventId, false);
    xhr.send();
    console.log("done");
}

function saveUser(name, email, password) {
    localStorage.setItem("user", name + email + password);
    console.log("saved");
}
