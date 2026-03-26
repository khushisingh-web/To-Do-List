var btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  // random color generate
  var r = Math.floor(Math.random() * 256);
  var g = Math.floor(Math.random() * 256);
  var b = Math.floor(Math.random() * 256);

  var color = "rgb(" + r + "," + g + "," + b + ")";

  // background change
  document.body.style.backgroundColor = color;
});
