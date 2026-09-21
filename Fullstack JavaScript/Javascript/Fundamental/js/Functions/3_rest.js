function sum(...args){
    let sum = 0;
    for (item of args)
        sum +=item;
    return sum;
}

function totalPrice(discount, ...prices){
    const sumPrice = prices.reduce((acc, current)=> acc+current);
    return (1-discount)*sumPrice;
}

console.log(sum(1,2,4,5,3,7));
console.log(totalPrice(0.1, 20,30,40));