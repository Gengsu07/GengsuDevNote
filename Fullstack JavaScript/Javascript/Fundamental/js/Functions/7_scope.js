const b = 4;;
{
    const a = 10;
}
function start(){
    const b = 'hai';
    console.log(b);
}
console.log(b);
start();
// console.log(a);

// let , var
function letVar(){
    for (var i=0; i<3; i++){
        var color = 'blue';
    }
    for (let i=0; i<3; i++){
        let lcolor = 'red';
    }
    console.log(color);
    console.log(lcolor);
}

letVar();

