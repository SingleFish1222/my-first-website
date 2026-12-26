// 報名表單的檢查和費用計算

var PRICE = 350; // 每人費用

var form = document.getElementById("signup-form");
var peopleSelect = document.getElementById("people");
var totalPrice = document.getElementById("total-price");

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
  if (email === "") {
    showError("email-error", "請輸入 Email");
    ok = false;
  } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    showError("email-error", "Email 格式好像不正確");
    ok = false;
  } else {
    showError("email-error", "");
  }

  // 手機可以不填，但有填就要是 10 碼數字
  var phoneDigits = phone.replace(/-/g, "");
  if (phone !== "" && phoneDigits.length !== 10) {
    showError("phone-error", "手機號碼應該是 10 碼");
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

  // 日期不能選過去的日子
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  if (date === "") {
    showError("date-error", "請選擇日期");
    ok = false;
  } else if (new Date(date) < today) {
    showError("date-error", "日期不能選過去的喔");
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
