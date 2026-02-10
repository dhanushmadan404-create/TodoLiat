var Content = document.getElementById("goal");
var Container = document.getElementById("container");
var add = document.getElementById("add");
var power = document.getElementById("input");
function powerOn() {
  if (power.style.visibility == "visible") {
    power.style.visibility = "hidden";
  } else {
    power.style.visibility = "visible";
  }
}
add.addEventListener("click", () => {
  let value = Content.value.trim();
  let div = document.createElement("div");
 const btn = document.createElement("button");
btn.textContent = "❌";
btn.addEventListener("click", function() {
  this.parentElement.remove();
});
  div.innerHTML = `
 
  <h1>Task1</h1>
${btn}
  
    <p>${value}</p>`;
  Container.append(div);
});
