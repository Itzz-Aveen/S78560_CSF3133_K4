/*  Automatic slideshow  */
let slideIndex = 0;

function showSlides() {
  // Error 3: class name was "slides"
  let slides = document.getElementsByClassName("slide");

  // Hide every slide first
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Move to the next slide, going back to the first after the last
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }

  // Error 4: array index starts at 0, so subtract 1
  slides[slideIndex - 1].style.display = "block";

  // Error 5: pass the function itself, do not call it
  setTimeout(showSlides, 3000);
}
showSlides();


/* ===== Volunteer progress bar ===== */
let progress = 0;
const joinBtn = document.getElementById("join");      // Error 6: was "Join"
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

// Update the bar width, the percentage text and the "full" state
function updateProgress() {
  bar.style.width = progress + "%";                 // Error 8: unit "%" added
  percentText.textContent = progress + "%";

  if (progress >= 100) {
    message.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    message.textContent = "";
    joinBtn.disabled = false;
  }
}

// Join button: add 10% each click, up to 100%
joinBtn.addEventListener("click", function () {
  if (progress < 100) {                             // Error 7: was <= 100
    progress += 10;
    updateProgress();
  }
});

// Reset button: return everything to 0%
resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgress();
});


/*  Collapsible FAQ: each item opens and closes on its own */
// Error 9: missing "." in the selector; querySelectorAll now selects every FAQ button
const buttons = document.querySelectorAll(".collapsible");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    // The answer panel is the element right after the button
    const panel = this.nextElementSibling;

    // Error 10: comparison uses === instead of =
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});
