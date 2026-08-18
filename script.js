/* =========================
   ENVELOPE
========================= */

function openEnvelope() {

  const envelope = document.getElementById("envelope");
  const screen = document.getElementById("envelope-screen");

  if (envelope.classList.contains("open")) {
    return;
  }

  envelope.classList.add("open");

  setTimeout(() => {
    screen.classList.add("hidden");
    document.body.style.overflow = "auto";
  }, 1700);
}


/* منع السكرول قبل فتح الظرف */

document.body.style.overflow = "hidden";


/* =========================
   COUNTDOWN
========================= */

/*
  تاريخ الحفل:
  3 سبتمبر 2026
  الساعة 8 مساءً
*/

const weddingDate = new Date(
  "September 3, 2026 20:00:00"
).getTime();


function updateCountdown() {

  const now = new Date().getTime();

  const distance = weddingDate - now;


  if (distance <= 0) {

    setCountdownValue("days", "00");
    setCountdownValue("hours", "00");
    setCountdownValue("mins", "00");
    setCountdownValue("secs", "00");

    return;
  }


  const days = Math.floor(
    distance / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const mins = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
  );

  const secs = Math.floor(
    (distance % (1000 * 60))
    / 1000
  );


  setCountdownValue("days", days);
  setCountdownValue("hours", hours);
  setCountdownValue("mins", mins);
  setCountdownValue("secs", secs);
}


function setCountdownValue(type, value) {

  const formatted =
    String(value).padStart(2, "0");


  const desktop = document.getElementById(
    "cd-" + type
  );

  const mobile = document.getElementById(
    "cm-" + type
  );


  if (desktop) {
    desktop.textContent = formatted;
  }

  if (mobile) {
    mobile.textContent = formatted;
  }
}


updateCountdown();

setInterval(updateCountdown, 1000);


/* =========================
   IMAGE ERROR HANDLING
========================= */

/*
  إذا لم توجد الصورة،
  يتم إخفاؤها ويظهر مكانها
  الحروف "م & ح".
*/

document.querySelectorAll("img").forEach(function(img) {

  img.addEventListener("error", function() {

    this.style.display = "none";

    const parent = this.parentElement;

    if (!parent) return;


    if (
      this.classList.contains("user-uploaded-img")
    ) {

      const placeholder =
        parent.querySelector(".photo-placeholder");

      if (placeholder) {
        placeholder.style.display = "flex";
      }

    }

  });

});