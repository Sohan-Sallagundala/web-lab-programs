// a) AJAX without jQuery
function loadText() {
   var x = new XMLHttpRequest();

   x.open("GET", "data.txt", true);

   x.onload = function() {
      document.getElementById("text1").innerHTML =
        x.responseText;
   };

   x.send();
}
// b) AJAX with jQuery
function loadTextJQuery() {
   $.ajax({
      url: "data.txt",
      success: function(data) {
         $("#text2").html(data);
      }
   });
}
// c) getJSON()
function loadJSON() {
   $.getJSON("data.json", function(data) {
      $("#text3").html(
         "Name: " + data.name + "<br>" +
         "Age: " + data.age + "<br>" +
         "Course: " + data.course
      );
   });
}

// d) parseJSON()
function parseJSONData() {
   var str = '{"name":"Rahul","age":20,"course":"CSE"}';

    var data = $.parseJSON(str);

    $("#text4").html(
       "Name: " + data.name + "<br>" +
       "Age: " + data.age + "<br>" +
       "Course: " + data.course
    );
}
