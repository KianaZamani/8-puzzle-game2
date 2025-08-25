const INITIAL_STATE = [
    [2, 3, 5],
    [1, 4, ""],
    [7, 8, 6],
];

const initial = INITIAL_STATE.flat();

$(".cell").each((index, item) => {
    $(item).find("span").text(initial[index]);
});

$(".cell").on("click", (event) => {
    const value = $(event.currentTarget).text();
    if (value === "") return;
    $(".cell span:empty").text(value);
    $(event.currentTarget).find("span").text("");
    let counter = +$("#moves").text();
    $("#moves").text(counter + 1);
    checkGame();
});

function checkGame() {
    let counter = 0;
    $(".cell").each((index, item) => {
        const value = $(item).text();
        if (value - 1 === index) {
            counter++;
        }
    });
    if (counter === 8) {
        $(".cell").css({ pointerEvents: "none" });
        $("#game_status").text("you win");
    }
}
$(".btn").on("click", () => {
    $("#moves").text(0);
    $("#game_status").text("Start moving Tile !");
    $(".cell").css({ pointerEvents: "auto" });
    $(".cell").each((index, item) => {
        $(item).find("span").text(initial[index]);
    });
});
