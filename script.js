const button = document.querySelector("#helloButton");
const statusText = document.querySelector("#statusText");

button.addEventListener("click", () => {
  const time = new Date().toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  statusText.textContent = `ปุ่มทำงานแล้ว เวลา ${time}`;
});
