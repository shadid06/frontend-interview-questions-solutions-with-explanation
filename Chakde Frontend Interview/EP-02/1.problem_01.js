// Input: computeAmount().lacs(15).crore(5).crore(2).lacs(20).thousand(45).crore(7).value();

function calculation() {
  this.totalAmount = 0;
  this.lacs = function (lac) {
    this.totalAmount += lac * 100000;
    return this;
  };
  this.crore = function (crore) {
    this.totalAmount += crore * 10000000;
    return this;
  };
  this.thousand = function (thousand) {
    this.totalAmount += thousand * 1000;
    return this;
  };
  this.value = function () {
    return this.totalAmount;
  };
}

function computeAmount() {
  return new calculation();
}

console.log(
  computeAmount()
    .lacs(15)
    .crore(5)
    .crore(2)
    .lacs(20)
    .thousand(45)
    .crore(7)
    .value()
);
