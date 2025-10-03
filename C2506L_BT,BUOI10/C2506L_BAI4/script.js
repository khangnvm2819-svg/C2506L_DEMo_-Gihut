function addItem() {
  const li = document.createElement("li");
  li.textContent = "Item mới";
  document.getElementById("list").appendChild(li);
}