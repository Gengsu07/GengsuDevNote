// function declaration
function walk() {
  console.log("walk");
}
walk()

// function expression
// anonymous -> function(){};
// named function -> function walk(){};
let run = function(){
       console.log('run')
};
const move = run;
move();
