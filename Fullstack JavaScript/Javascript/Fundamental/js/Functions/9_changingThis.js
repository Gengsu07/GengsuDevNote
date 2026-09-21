// this di dalam callback function
// shg this -> global
const video = {
  title: "AbraCadaBra",
  data: [1, 2],
  showData() {
    this.data.forEach(function (tag) {
      console.log(this, tag);
    });
  },
};

// menyimpan this sebelum callback
// this -> object/induk
const svideo = {
  title: "AbraCadaBra",
  data: [1, 2],
  showData() {
    const self = this;
    this.data.forEach(function (tag) {
      console.log(self.title, tag);
    });
  },
};

//menggunakan method `call, apply, bind`
// bedanya apply argument dalam bentuk array
// bind mengembalikan function baru yang terikat permanent dengan this/konteks yg baru diberkikan
function showData(a, b) {
  console.log(this);
  console.log(a);
  return;
}
const bindVideo = {
  title: "AbraCadaBra",
  data: [1, 2],
  showData() {
    this.data.forEach(
      function (tag) {
        console.log(this, tag);
      }.bind(this)
      // this dalam bind refer to this sebelum callback which is object
    );
  },
};

const arrVideo = {
  title: "AbraCadaBra",
  data: [1, 2],
  showData() {
    this.data.forEach((tag) => console.log(this, tag));
  },
};
console.log("default");
video.showData();
console.log("simpan dlu sebelum callback:");
svideo.showData();
console.log("call:");
showData.call({ title: "AbraCadaBra", data: [1, 2] }, 7, 8);
console.log("apply:");
showData.apply({ title: "AbraCadaBra", data: [1, 2] }, [7, 8]);
console.log("bind:");
showData.bind({ title: "AbraCadaBra", data: [1, 2] })();
bindVideo.showData();
console.log("arrow function(recomended):");
arrVideo.showData();
