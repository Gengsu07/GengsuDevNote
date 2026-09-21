// method dalam object, maka this refer ke dalam object tersebut
const video = {
    title: 'test',
    play(){
        console.log(this)
    }
}
video.play();

// function tidak dalam object , this refer ke window dlm browser atau global dlm node

function showPlay(){
    console.log(this);
}
showPlay();

// this dalam Constructor function
function Video(title){
    this.title = title;
    console.log(this);
}
const vi = new Video('UjiCoba');
vi;

// this di dalam callback function
const newVideo = {
    title: 'AbraCadaBra',
    data: [1,2,5,6,4],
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