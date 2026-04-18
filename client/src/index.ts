const button = document.getElementById("navbtn");
const header = document.getElementsByTagName("header")
let clicked = false
button?.addEventListener("click", (e) => {
  if (typeof(header[0]) === "undefined") {
    return console.log("watafuk")
  }
  if (clicked) {
    header[0].classList.remove("unhide")
    console.log("STOPPPPPPP")
    clicked = !clicked
    return
  }
  header[0].classList.add("unhide")
  console.log("YEEEES PRESS ME MOREEEEE");
  clicked = true
})
