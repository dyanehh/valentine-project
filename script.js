const noBtn = document.getElementById("no");

noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 60 + "vw";
  noBtn.style.top = Math.random() * 60 + "vh";
});
function showPopup() {
  document.getElementById("popup").classList.remove("hidden");
}

function closePopup() {
  document.getElementById("popup").classList.add("hidden");
}
const yesBtn = document.getElementById("yes");

yesBtn.addEventListener("click", showPopup);