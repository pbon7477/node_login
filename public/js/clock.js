const date = new Date();

const seconds = date.getSeconds();
let minutes = date.getMinutes();
minutes = (minutes < 10) ? '0'+ minutes : minutes;
const hour = date.getHours();

let am_pm = "";
if (hour > 0 && hour < 12) {
  am_pm = "AM";
} else {
  am_pm = "PM";
}

if (!localStorage.getItem("ingreso")) {
  const ingreso = `${hour}:${minutes}:${seconds} ${am_pm}`;
  localStorage.setItem("ingreso", ingreso);
}

hora_ingreso.innerText = `Hora: ${hour}:${minutes}:${seconds} ${am_pm}\n`;
