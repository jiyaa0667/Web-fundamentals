var unit = "metric";

// switch between metric and imperial
function setUnit(newUnit) {
  unit = newUnit;

  document.getElementById("metricBtn").className = (unit == "metric") ? "on" : "";
  document.getElementById("imperialBtn").className = (unit == "imperial") ? "on" : "";

  if (unit == "metric") {
    document.getElementById("weightLabel").textContent = "Weight (kg)";
    document.getElementById("heightLabel").textContent = "Height (cm)";
    document.getElementById("weight").placeholder = "e.g. 65";
    document.getElementById("height").placeholder = "e.g. 170";
  } else {
    document.getElementById("weightLabel").textContent = "Weight (lb)";
    document.getElementById("heightLabel").textContent = "Height (inches)";
    document.getElementById("weight").placeholder = "e.g. 143";
    document.getElementById("height").placeholder = "e.g. 67";
  }

  // clear the old numbers
  document.getElementById("weight").value = "";
  document.getElementById("height").value = "";
  document.getElementById("result").className = "";
}

function calculateBMI() {
  var weight = document.getElementById("weight").value;
  var height = document.getElementById("height").value;
  var result = document.getElementById("result");

  // check that both values are filled in
  if (weight <= 0 || height <= 0) {
    alert("Please enter a valid weight and height.");
    return;
  }

  var bmi;

  if (unit == "metric") {
    var heightInMetres = height / 100;
    bmi = weight / (heightInMetres * heightInMetres);
  } else {
    bmi = 703 * weight / (height * height);
  }

  bmi = bmi.toFixed(1);

  var category = "";
  var colorClass = "";
  var tip = "";

  if (bmi < 18.5) {
    category = "Underweight";
    colorClass = "underweight";
    tip = "A little more nourishing food could help. A doctor can guide you.";
  } else if (bmi < 25) {
    category = "Normal";
    colorClass = "normal";
    tip = "Great! Keep up your healthy habits.";
  } else if (bmi < 30) {
    category = "Overweight";
    colorClass = "overweight";
    tip = "Regular movement and balanced meals can help.";
  } else {
    category = "Obese";
    colorClass = "obese";
    tip = "Please consider talking to a doctor for support.";
  }

  document.getElementById("bmiNumber").textContent = bmi;
  document.getElementById("bmiCategory").textContent = category;
  document.getElementById("bmiTip").textContent = tip;

  // restart the pop animation each time
  result.className = "";
  void result.offsetWidth;
  result.className = "pop " + colorClass;

  // move the marker (the bar goes from BMI 10 to BMI 40)
  var position = (bmi - 10) / 30 * 100;
  if (position < 0) position = 0;
  if (position > 100) position = 100;

  document.getElementById("marker").style.left = "0%";
  setTimeout(function () {
    document.getElementById("marker").style.left = position + "%";
  }, 50);
}

// pressing Enter also calculates
document.addEventListener("keydown", function (e) {
  if (e.key == "Enter") {
    calculateBMI();
  }
});

// fade things in when they come into view
var items = document.querySelectorAll(".reveal");
var revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

items.forEach(function (item) {
  revealObserver.observe(item);
});

// highlight the nav link of the section you are in
var sections = document.querySelectorAll("section");
var links = document.querySelectorAll("nav a");

var navObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      links.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") == "#" + entry.target.id) {
          link.classList.add("active");
        }
      });
    }
  });
}, { threshold: 0.5 });

sections.forEach(function (section) {
  navObserver.observe(section);
});