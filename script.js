var can = document.getElementById("xb");
var ad = document.querySelector(".ad1");
if (can && ad) { // <-- ADD THIS CHECK
  can.addEventListener("click", function () {
    ad.style.display = "none";
  });
}

var slide = document.querySelector(".slidebar");
if (slide) { // <-- ADD THIS CHECK
  const pic = ["ad-1.png", "ad-2.png"];
  console.log(pic.length);
  let index = 0;

  function changepic() {
    // 1. Slide out and fade
    slide.classList.add("move");

    // 2. Wait 300ms, swap the image, and slide back in
    setTimeout(function () {
      slide.style.backgroundImage = `url('${pic[index]}')`;
      slide.classList.remove("move");
    }, 200);
  }

  var next = document.querySelector("#next");

  next.addEventListener("click", function () {
    index = index + 1;
    if (index >= pic.length) {
      index = 0;
    }
    changepic();
  });

  var prev = document.querySelector("#prev");

  prev.addEventListener("click", function () {
    index = index - 1;
    if (index < 0) {
      index = pic.length - 1;
    }
    changepic();
  });

  changepic();
}

var hearts = document.querySelectorAll(".heart");

hearts.forEach(function (heart) {
  heart.addEventListener("click", function () {
    var img = heart.querySelector("img");

    if (img.src.includes("blackheart.png")) {
      img.src = "./redheart.png";
    } else {
      img.src = "./blackheart.png";
    }
  });
});

var menu = document.querySelector("#menu");
var sidebar = document.querySelector(".side-bar");
var close1 = document.querySelector("#close");

menu.addEventListener("click", function () {
  sidebar.style.left = "0%";
});

close1.addEventListener("click", function () {
  sidebar.style.left = "-100%";
});


var sea = document.querySelector("#sea");
var box = document.querySelectorAll(".c-p1");

sea.addEventListener("keyup", function(event) {
  var enter = event.target.value.toLowerCase();

  for (var i = 0; i < box.length; i++) {
    var text = box[i].querySelector("h3");
    var ct = text.textContent.toLowerCase();

    if (ct.indexOf(enter) > -1) {
      box[i].style.display = ""; 
    } else {
      box[i].style.display = "none";
    }
  }
});









var checks = document.querySelectorAll('.col-b1 input[type="checkbox"]');
var box = document.querySelectorAll(".c-p1");

for (var c = 0; c < checks.length; c++) {
  checks[c].addEventListener("change", function() {

    
    var selected = [];
    for (var j = 0; j < checks.length; j++) {
      if (checks[j].checked) {
        selected.push(checks[j].name.toLowerCase());
      }
    }

    
    for (var i = 0; i < box.length; i++) {
      
      var tags = (box[i].getAttribute("data-tags") || "").toLowerCase();
      var title = box[i].querySelector("h3").textContent.toLowerCase();
      var combined = tags + " " + title;

      
      if (selected.length === 0) {
        box[i].style.display = "";
        continue;
      }

      
      var match = false;
      for (var k = 0; k < selected.length; k++) {
        if (combined.indexOf(selected[k]) > -1) {
          match = true;
          break;
        }
      }

      if (match) {
        box[i].style.display = "";
      } else {
        box[i].style.display = "none";
      }
    }
  });
}





