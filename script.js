let son = 10;

setInterval(function() {

  document.getElementById("number").innerHTML = son;

  red.style.background = "gray";
  yellow.style.background = "gray";
  green.style.background = "gray";

  if (son >= 8) {
    red.style.background = "red";
  }

  if (son >= 5 && son <= 7) {
    yellow.style.background = "yellow";
  }

  if (son >= 1 && son <= 4) {
    green.style.background = "green";
  }

  if (son > 0) {
    son--;
  }

}, 1000);