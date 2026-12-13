const total = document.querySelector("#counter");
const remaining = document.querySelector("#remaining");
const textarea = document.querySelector("#text-area");

textarea.addEventListener("keyup", count);

function count() {
  total.innerText = textarea.value.length;
  remaining.innerText = textarea.getAttribute("maxLength") - textarea.value.length;
}