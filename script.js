const PRICE = 350;

const form = document.querySelector("#signup-form");
const peopleSelect = document.querySelector("#people");
const totalPrice = document.querySelector("#total-price");
const dateInput = document.querySelector("#date");

const today = new Date();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
dateInput.min = today.getFullYear() + "-" + month + "-" + day;

peopleSelect.addEventListener("change", function () {
  const people = Number(peopleSelect.value);
  totalPrice.textContent = people * PRICE;
});

function showError(id, message) {
  document.querySelector("#" + id).textContent = message;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const phone = document.querySelector("#phone").value.trim();
  const people = peopleSelect.value;
  const date = dateInput.value;

  let ok = true;

  if (name === "") {
    showError("name-error", "請輸入姓名");
    ok = false;
  } else {
    showError("name-error", "");
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    showError("email-error", "Email 格式不正確");
    ok = false;
  } else {
    showError("email-error", "");
  }

  const phoneDigits = phone.replace(/-/g, "");
  if (phone !== "" && phoneDigits.length !== 10) {
    showError("phone-error", "手機號碼格式不正確");
    ok = false;
  } else {
    showError("phone-error", "");
  }

  if (people === "") {
    showError("people-error", "請選擇參加人數");
    ok = false;
  } else {
    showError("people-error", "");
  }

  if (date === "") {
    showError("date-error", "請選擇日期");
    ok = false;
  } else {
    showError("date-error", "");
  }

  if (!ok) {
    return;
  }

  const total = Number(people) * PRICE;
  document.querySelector("#success-text").textContent =
    name + "，你已報名 " + date + " 的大稻埕午後散步，共 " +
    people + " 人，費用 " + total + " 元。確認信會寄到 " + email + "。";

  form.hidden = true;
  document.querySelector("#success").hidden = false;
});

document.querySelector("#again-btn").addEventListener("click", function () {
  form.reset();
  totalPrice.textContent = "0";
  form.hidden = false;
  document.querySelector("#success").hidden = true;
});
