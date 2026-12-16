$(document).ready(function()
{

     // a) Append content to paragraph

     $("#add").click(function()
     {
       var x = $("#text").val();

        $("#p").append(" " + x);
     });


     // a) Append content to list

     $("#addlist").click(function()
     {
       var x = $("#item").val();

        $("#list").append("<li>" + x + "</li>");
     });


     // b) Animate the div
     // c) Change background color
    $("#animate").click(function()
    {
       $("#box").animate(
       {
          width: "200px",
          height: "150px",
          left: "200px"
       },
       1000,
       function()
       {
          $(this).css("background-color", "red");
       });
    });

  });
