console.log("MoneyHash Headless Class");
console.log(window.MoneyHash.default);

const moneyHash = new window.MoneyHash.default({
  type: "payment",
  // publicApiKey: '<...>'
});

console.log("-------------------------------");

console.log("MoneyHash Instance:");
console.log(moneyHash);

moneyHash
  .renderForm({
    selector: "#container",
    intentId: "9RalkRd",
  })
  .then(console.log);
