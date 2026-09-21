let numbers = [1, 2, 3, 4, 5];
let another = numbers;

// numbers = [];
// console.log(numbers);
// console.log(another);

// numbers.length = 0; // Clear the array
// console.log(numbers);

// numbers.splice(0, numbers.length);
// console.log(numbers);
// console.log(another);

while (numbers.length > 0) numbers.pop();

console.log(numbers);
console.log(another);

// var let
var check = 'this is from global var';

function varSum(a,b){
    console.log(a+b);
}

//this
const video = {
    title: 'test',
    play(){
        console.log(this)
    }
}

video.play();

function showPlay(){
    console.log(this);
}
showPlay();

function Video(title){
    this.title = title;
    console.log(this);
}
const vi = new Video('UjiCoba');


const newVideo = {
    title: 'AbraCadaBra',
    data: [1,2],
    showData(){
        this.data.forEach(function(tag) {
            console.log(this, tag);
        })
    },
     showDataCurrentContext(){
        this.data.forEach(function(tag) {
            console.log(this, tag);
        },this)
    }
}
newVideo.showData();
newVideo.showDataCurrentContext();