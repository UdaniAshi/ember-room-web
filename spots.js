/* =====================================================
   FOUNDING SPOTS: the only place to update the count.
   When someone pays for a founding spot, add 1 to
   FOUNDING_SPOTS_TAKEN. The home page, Programmes page
   and Founding Offer page all update.
   ===================================================== */
var FOUNDING_SPOTS_TOTAL = 10;
var FOUNDING_SPOTS_TAKEN = 8;

/* Fills in the "2 founding spots left" wording. No need to edit below. */
document.addEventListener("DOMContentLoaded", function () {
  var left = Math.max(0, FOUNDING_SPOTS_TOTAL - FOUNDING_SPOTS_TAKEN);
  var text = left === 0 ? "All founding spots are taken"
           : left + " founding spot" + (left === 1 ? "" : "s") + " left";
  document.querySelectorAll(".js-spots").forEach(function (el) { el.textContent = text; });
});
