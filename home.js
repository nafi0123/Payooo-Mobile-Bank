const validPin = 1234;
let transactionsData = [];
// add money feature

function getInputNumber(id) {
  return parseInt(document.getElementById(id).value);
}

function getInnerText(id) {
  return parseInt(document.getElementById(id).innerText);
}

function setInnerText(val) {
  document.getElementById("available-balance").innerText = val;
}

function togglingFeature(id) {
  const forms = document.getElementsByClassName("form");

  for (let form of forms) {
    form.style.display = "none";
  }

  document.getElementById(id).style.display = "block";
}

function handleButtonToggle(id) {
  const formBtns = document.getElementsByClassName("form-btn");

  for (const btn of formBtns) {
    btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    btn.classList.add("border-gray-300");
  }

  document.getElementById(id).classList.remove("border-gray-300");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// logOut
document.getElementById("btn-log").addEventListener("click", function () {
  window.location.href = "./index.html";
});

// add money
document
  .getElementById("add-money-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const bank = document.getElementById("bank").value;
    const accountNumber = getInputNumber("account-number");
    const amount = getInputNumber("add-amount");
    const pinNumber = getInputNumber("add-pin");

    if (amount <= 0) {
      alert("Invalid Amount");

      return;
    }
    const aviBal = getInnerText("available-balance");

    if (accountNumber.length < 11) {
      alert("Invalid account Number");
      return;
    }

    if (pinNumber !== validPin) {
      alert("Invalid pin Number");
      return;
    }

    const totalNewBal = aviBal + amount;

    setInnerText(totalNewBal);

    const data = {
      name: "Add Money",
      date: new Date().toLocaleTimeString(),
    };

    transactionsData.push(data);

    console.log(transactionsData);
  });

//cash out money feature

document.getElementById("withdraw-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const amount = getInputNumber("withdraw-amount");

  const availableBalance = getInnerText("available-balance");

  if (amount <= 0 || amount > availableBalance) {
    alert("Invalid Amount");

    return;
  }

  const totalNewAvailableBalance = availableBalance - amount;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: "CashOut",
    date: new Date().toLocaleTimeString(),
  };

  transactionsData.push(data);

  console.log(transactionsData);
});

// Transfer money

document.getElementById("send-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const amount = getInputNumber("Amount-transfer");
  const availableBalance = getInnerText("available-balance");

  if (amount <= 0 || amount > availableBalance) {
    alert("Invalid Amount");

    return;
  }
  const pinNumber = getInputNumber("pin-trans");

  if (pinNumber != validPin) {
    alert("Invalid Pin Number");
    return;
  }
  const totalNewAvailableBalance = availableBalance - amount;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: "Transfer Money",
    date: new Date().toLocaleTimeString(),
  };
  transactionsData.push(data);
});

// get bonus

document.getElementById("bonus-btn").addEventListener("click", function (e) {
  e.preventDefault();
  const coupon = 12359;
  const inputVal = getInputNumber("bonus-input-val");

  if (coupon === inputVal) {
    const availableBalance = getInnerText("available-balance");

    const totalNewAvailableBalance = availableBalance + 1000;

    setInnerText(totalNewAvailableBalance);
    alert("You got a bonus 1000 tk");
  } else {
    alert("You got a not bonus");
  }

  const data = {
    name: "Get Bonus",
    date: new Date().toLocaleTimeString(),
  };
  transactionsData.push(data);
});

// pay bill

document.getElementById("pay-btn").addEventListener("click", function (e) {
  e.preventDefault();

  const amount = getInputNumber("Amount-pay");

  const bank = getInputNumber("pay-input");
  const availableBalance = getInnerText("available-balance");
  if (amount <= 0 || amount > availableBalance) {
    alert("Invalid Amount");

    return;
  }

  const pinNumber = getInputNumber("pay-pin");

  if (pinNumber != validPin) {
    alert("Invalid Pin Number");
    return;
  }

  const totalNewAvailableBalance = availableBalance - amount;

  setInnerText(totalNewAvailableBalance);

  const data = {
    name: "Pay Bill",
    date: new Date().toLocaleTimeString(),
  };
  transactionsData.push(data);
});

// Transactions
document
  .getElementById("transactions-button")
  .addEventListener("click", function () {
    const transactionsContainer = document.getElementById(
      "transaction-container"
    );
    transactionsContainer.innerHTML = "";

    for (const data of transactionsData) {
      const div = document.createElement("div");

      if (data.name.toLowerCase() === "Add Money".toLowerCase()) {


        div.innerHTML = `
            <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/wallet1.png" class="mx-auto" alt="" />
                  </div>
                  <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                  </div>
              </div>
      
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
    `;

        transactionsContainer.appendChild(div);
      }else if(data.name.toLowerCase() === "CashOut".toLowerCase()) {


        div.innerHTML = `
            <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/send1.png" class="mx-auto" alt="" />
                  </div>
                  <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                  </div>
              </div>
      
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
    `;

        transactionsContainer.appendChild(div);
      }else if (data.name.toLowerCase() === "Transfer Money".toLowerCase()) {
        div.innerHTML = `
        <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/money1.png" class="mx-auto" alt="" />
                  </div>
                  <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                  </div>
              </div>
      
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        `;

        transactionsContainer.appendChild(div);
      } else if (data.name.toLowerCase() === "Get Bonus".toLowerCase()) {
        div.innerHTML = `
        <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/bonus1.png" class="mx-auto" alt="" />
                  </div>
                  <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                  </div>
              </div>
      
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        `;

       transactionsContainer.appendChild(div);
      } else if (data.name.toLowerCase() === "Pay Bill".toLowerCase()) {
        div.innerHTML = `
        <div class=" bg-white rounded-xl p-3 flex justify-between items-center mt-3">
              <div class="flex items-center">
                  <div class="p-3 rounded-full bg-[#f4f5f7]">
                    <img src="./assets/purse1.png" class="mx-auto" alt="" />
                  </div>
                  <div class="ml-3">
                    <h1>${data.name}</h1>
                    <p>${data.date}</p>
                  </div>
              </div>
      
              <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        `;

       transactionsContainer.appendChild(div);
      }
    }
    
  });

// toggling feature

document.getElementById("add-button").addEventListener("click", function (e) {
  togglingFeature("add-money-parent");
  handleButtonToggle("add-button");
});

document
  .getElementById("cash-out-button")
  .addEventListener("click", function (e) {
    togglingFeature("cash-out-parent");
    handleButtonToggle("cash-out-button");
  });
document
  .getElementById("transfer-button")
  .addEventListener("click", function (e) {
    togglingFeature("transfer-money-parent");
    handleButtonToggle("transfer-button");
  });
document.getElementById("bonus-button").addEventListener("click", function (e) {
  togglingFeature("get-bonus-parent");
  handleButtonToggle("bonus-button");
});
document.getElementById("bill-button").addEventListener("click", function (e) {
  togglingFeature("pay-bill-parent");
  handleButtonToggle("bill-button");
});
document
  .getElementById("transactions-button")
  .addEventListener("click", function (e) {
    togglingFeature("transactions-parent");
    handleButtonToggle("transactions-button");
  });
