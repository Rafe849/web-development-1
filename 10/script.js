const display = document.getElementById("display");
const keys = document.querySelector(".keys");

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const action = btn.dataset.action;
  if (action === "clear") return (display.value = "");
  if (action === "del") return (display.value = display.value.slice(0, -1));
  if (action === "eval") {
    try {
      const expr = display.value.replace(/[^0-9+\-*/.]/g, "");
      display.value = String(Function(`return (${expr})`)());
    } catch {
      display.value = "Error";
    }
    return;
  }

  display.value += btn.dataset.val;
});