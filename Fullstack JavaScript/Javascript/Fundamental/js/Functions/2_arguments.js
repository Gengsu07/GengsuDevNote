function sum(a,b){
    return a+b;
}

function sums(){
    let sum = 0;
    for (item of arguments)
        sum +=item;
    return sum;
}

console.log(sum(4));
console.log(sums(1,2,4,5,3,7));