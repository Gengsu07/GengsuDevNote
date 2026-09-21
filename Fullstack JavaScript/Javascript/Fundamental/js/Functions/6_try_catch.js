const user = {
  firstName: "Sugeng",
  lastName: "Wahyudi",
  set namaLengkap(value){
    if (typeof value !== 'string'){
      throw new Error('Nama lengkap harus string!');
    }
    const partsname = value.split(' ');
    user.firstName = partsname[0];
    user.lastName = partsname[1];
  }
};

try {
  user.namaLengkap = undefined;
}
catch(e){
  console.log(e);
}
console.log(user.firstName);