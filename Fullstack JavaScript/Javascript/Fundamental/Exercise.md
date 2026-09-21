
##### Demerits Point
```javascript
// Demerits points
checkSpeed(72); // Points: 2

function checkSpeed(speed) {
// buat const agar jelas dan mudah diubah jika di codebase sering digunakan
const speedLimit = 70;
const kmPerPoint = 5;
  
// gunakan if kemudian return sehingga codeblock dibawahnya tidak perlu dicek/ekseskusi
if (speed < speedLimit + kmPerPoint) {
	console.log("Ok");
	return;
}

if (speed > speedLimit) {
// gunakan const untuk nilai yang tidak berubah
	const points = Math.floor((speed - speedLimit) / kmPerPoint);
	if (points <= 12) console.log("Points: " + points);
else console.log("License suspended");
}
}
```