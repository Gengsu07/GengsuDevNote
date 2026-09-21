const user = {
  firstName: "Sugeng",
  lastName: "Wahyudi",
  // function biasa, harus dipanggil sbg method ()
  fullName() {
    return `${user.firstName} ${user.lastName}`;
  },
  // getters, bisa dipanggil spt atribut tanpa ()
  get namaLengkap(){
     return `${user.firstName} ${user.lastName}`;
  },
  // setters, agar data dapat diubah sesuai keinginan
  set namaLengkap(value){
    const partsname = value.split(' ');
    user.firstName = partsname[0];
    user.lastName = partsname[1];
  }
};

console.log(user.fullName());
console.log(user.namaLengkap);

user.namaLengkap = 'Wahyudi Sugeng';
console.log(user.namaLengkap);
