let button = document.getElementById("btn")

//An event is a signal that tells something has happened

button.addEventListener("click", () => {
    // alert("I was clicked")
    document.querySelector(".box").innerHTML = "<b>Yayy!! You were Clicked</b> Enjoy your click"
})

button.addEventListener("dblclick", () => {
    document.querySelector(".box").innerHTML = "Now you have been <b>Double Clicked</b>"
})

// contextmenu => Works only on right click
button.addEventListener("contextmenu", ()  => {
    document.querySelector(".box").innerHTML = "You have been Right Clicked now"
    alert("Its an alert due to Right Click")
})

// e => means EVENT OBJECT

document.addEventListener("keydown" ,(e) => {
    console.log(e, e.key, e.keyCode)
})