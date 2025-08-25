// event delegation
$(document).on("click", ".list-group-item", () => {
    alert("clicked");
});

$("#myButton").on("click", () => {
    $(".list-group-item").closest(".list-group").slideToggle();
});

// $(".list-group-item").next();
// $(".list-group-item").prev();
// $(".list-group-item").parent();
$(".list-group").empty();
$(".list-group").remove();
$(".list-group").find(".list-group-item").addClass("text-primary");

$("#newItem").on("change", () => {
    console.log($("#newItem").val());
});
