function compoundInterest(principal, rate, timesCompounded, years) {
    const amount = principal * Math.pow((1 + rate / timesCompounded), timesCompounded * years);
    return amount;
}
console.log(compoundInterest(1000, 0.05, 4, 10));
console.log(compoundInterest(1500, 0.043, 12, 6));
console.log(compoundInterest(2000, 0.03, 1, 5));
console.log(compoundInterest(2500, 0.04, 2, 8));
console.log(compoundInterest(3000, 0.06, 365, 3));
console.log(compoundInterest(5000, 0.07, 4, 15));