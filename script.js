// 報名表單的檢查和費用計算

var PRICE = 350; // 每人費用

var form = document.getElementById("signup-form");
var peopleSelect = document.getElementById("people");
var totalPrice = document.getElementById("total-price");

// 日期欄位最早只能選今天，過去的日期直接不能選
var dateInput = document.getElementById("date");
var today = new Date();
var month = String(today.getMonth() + 1).padStart(2, "0");
var day = String(today.getDate()).padStart(2, "0");
dateInput.min = today.getFullYear() + "-" + month + "-" + day;

// 人數改變的時候，重新計算總費用
peopleSelect.addEventListener("change", function () {
  var people = Number(peopleSelect.value);
  totalPrice.textContent = people * PRICE;
});

// 顯示錯誤訊息的小工具
function showError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", function (event) {
  // 先不要真的送出，自己檢查完再決定
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var people = peopleSelect.value;
  var date = document.getElementById("date").value;

  var ok = true;

  // 姓名不能空白
  if (name === "") {
    showError("name-error", "請輸入姓名");
    ok = false;
  } else {
    showError("name-error", "");
  }

  // Email 要有 @ 和 .
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    showError("email-error", "Email 格式不正確");
    ok = false;
  } else {
    showError("email-error", "");
  }

  // 手機可以不填，但有填就要是 10 碼數字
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

  // 日期欄位已經限制不能選過去的，這裡只要檢查有沒有選
  if (date === "") {
    showError("date-error", "請選擇日期");
    ok = false;
  } else {
    showError("date-error", "");
  }

  if (!ok) {
    return;
  }

  // 檢查通過，顯示成功訊息
  var total = Number(people) * PRICE;
  document.getElementById("success-text").textContent =
    name + "，你已報名 " + date + " 的大稻埕午後散步，共 " +
    people + " 人，費用 " + total + " 元。確認信會寄到 " + email + "。";

  form.hidden = true;
  document.getElementById("success").hidden = false;
});

// 按「再報名一位」就把表單顯示回來
document.getElementById("again-btn").addEventListener("click", function () {
  form.reset();
  totalPrice.textContent = "0";
  form.hidden = false;
  document.getElementById("success").hidden = true;
});
