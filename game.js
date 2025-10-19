var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];
var started = false;
var level = 0;

$(document).keydown(function (event){
    if (!started){
        $("#level-title").text("Level: " + level);
        nextSequence();
        started = true;
    }
})


$(".btn").click(function(){
        var userChosenColor = $(this).attr("id");
        userClickedPattern.push(userChosenColor);
        playSound(userChosenColor);
        animatePress(userChosenColor);
        checkAnswer(userClickedPattern.length-1);
})

function checkAnswer (currentLevel)
{
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel])
    {
        if (gamePattern.length === userClickedPattern.length)
        {
            setTimeout(function ()
            {
                nextSequence()
            }, 1000)
        }
    }
    else
    {
        playSound("wrong")
        $("html").addClass("wrong");
        setTimeout(function () {
            $("html").removeClass("wrong");
        },200);
        $("#level-title").text("Game Over. Press Any Key To Restart");
        startOver();
    }
}

function startOver()
{
    level = 0;
    started = false;
    gamePattern = [];
}

function nextSequence ()
{
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level: " + level);
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColor = buttonColours[randomNumber];
    gamePattern.push(randomChosenColor);

    $("#"+randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);

    playSound(randomChosenColor);

}

function playSound (name){
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

function animatePress(currentColor)
{
    $("#"+currentColor).addClass("pressed");

    setTimeout(function(){
        $("#"+currentColor).removeClass("pressed");
    },100);
}

