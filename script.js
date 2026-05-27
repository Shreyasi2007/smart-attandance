function addAttendance(){

  let name = document.getElementById("name").value;
  let roll = document.getElementById("roll").value;
  let date = document.getElementById("date").value;
  let status = document.getElementById("status").value;

  if(name === "" || roll === "" || date === ""){
    alert("Please fill all fields!");
    return;
  }

  let table = document
    .getElementById("attendanceTable")
    .getElementsByTagName("tbody")[0];

  let newRow = table.insertRow();

  let statusClass = status === "Present"
    ? "present"
    : "absent";

  newRow.innerHTML = `
    <td>${name}</td>
    <td>${roll}</td>
    <td>${date}</td>
    <td class="${statusClass}">
      ${status}
    </td>

    <td>
      <button class="delete-btn"
      onclick="deleteRow(this)">
        Delete
      </button>
    </td>
  `;

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
  document.getElementById("date").value = "";
  document.getElementById("status").value = "Present";
}

function deleteRow(button){
  let row = button.parentElement.parentElement;
  row.remove();
}