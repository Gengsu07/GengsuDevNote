// cara lama pakai logical
function interest(principal, rate, years){
    rate = rate || 3.5;
    years = years || 5;

    return principal * rate/100 * years;
}
// cara baru
function interest1(principal,rate = 3.5,years = 5){
    return principal * rate/100 * years;
}

console.log(interest(1000));
console.log(interest1(1000));