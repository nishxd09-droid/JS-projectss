let count = 0;

const displayCount = document.getElementById("count");
const increase = document.getElementById("btn-3");
const reset = document.getElementById("btn-2");
const decrease = document.getElementById("btn-1");

increase.addEventListener("click", () => {
  count++;
  displayCount.textContent = count;
});

decrease.addEventListener("click", () => {
  count--;
  displayCount.textContent = count;
})
reset.addEventListener("click", () => {
  count = 0;
  displayCount.textContent = count;
})