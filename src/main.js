import './style.css'
import dayjs from "dayjs";
import MicroModal from "micromodal";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc);
dayjs.extend(timezone);

let selectedTimezone = localStorage.getItem("timezone") || dayjs.tz.guess();

function updateTime() {
  let timeElement = document.getElementById("time");

  let currentTime = dayjs().tz(selectedTimezone).format("hh:mm:ss A");

  timeElement.textContent = currentTime;

  document.getElementById("timezone").textContent = selectedTimezone;

  let currentDate = dayjs().tz(selectedTimezone).format("dddd, DD MMMM YYYY");

  document.getElementById("date").textContent = currentDate;

}

updateTime();

setInterval(updateTime, 1000);

MicroModal.init();

let timezoneSelect = document.getElementById("timezone-select");

let timezones = Intl.supportedValuesOf("timeZone");
timezones.forEach(function (zone) {
  let option = document.createElement("option");
  option.value = zone;
  option.textContent = zone;
  timezoneSelect.appendChild(option);

});

timezoneSelect.addEventListener("change", function () {
  if (timezoneSelect.value !== "") {
    selectedTimezone = timezoneSelect.value;

    localStorage.setItem("timezone", selectedTimezone);

    updateTime();

    MicroModal.close("timezone-modal");
  }
});