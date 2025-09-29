import { getCurrentDate } from "./dateModule.js";

document.getElementById("showDateBtn").addEventListener("click", () => {
  
  let dateDiv = document.getElementById("dateDisplay");

  
  if (!dateDiv) {
    dateDiv = document.createElement("div");
    dateDiv.id = "dateDisplay";
    document.body.appendChild(dateDiv);
  }

  dateDiv.textContent = getCurrentDate();
});