
var PRICE = 350;

var form = document.getElementById("signup-form");
var peopleSelect = document.getElementById("people");
var totalPrice = document.getElementById("total-price");

var dateInput = document.getElementById("date");
var today = new Date();
var month = String(today.getMonth() + 1).padStart(2, "0");
var day = String(today.getDate()).padStart(2, "0");
dateInput.min = today.getFullYear() + "-" + month + "-" + day;

peopleSelect.addEventListener("change", function () {
  var people = Number(peopleSelect.value);
  totalPrice.textContent = people * PRICE;
});

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var people = peopleSelect.value;
  var date = document.getElementById("date").value;

  var ok = true;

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

  var phoneDigits = phone.replace(/-/g, "");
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

  var total = Number(people) * PRICE;
  document.getElementById("success-text").textContent =
    name + "，你已報名 " + date + " 的大稻埕午後散步，共 " +
    people + " 人，費用 " + total + " 元。確認信會寄到 " + email + "。";

  form.hidden = true;
  document.getElementById("success").hidden = false;
});

document.getElementById("again-btn").addEventListener("click", function () {
  form.reset();
  totalPrice.textContent = "0";
  form.hidden = false;
  document.getElementById("success").hidden = true;
});
