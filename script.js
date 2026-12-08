let x;
var y;
const h =10;
let name = prompt("please enter your name!");
let n = 10;
console.log(typeof(n))
let s = "amina";
console.log(typeof(s))
let o;
console.log(typeof(x))
let first =Number (prompt("Enter the first number:"));
let second =Number (prompt("Enter the second number:"));
if (first> second) {
    alert(`${first} biggest than ${second}`);
}
else if(second >first ){
    alert(`${first} smaller than ${second}`);
}
else {
    console.log(first + "equals" +second);
}
for (let index = 0; index < 10 ; index++){
    if (index == 4)
        continue;
    console.log(index)
}
let z = 0;
while(z <= 10)
{
    if (z %2 == 0)
        console.log(z);
    z++ ;
}
let e = 0;
do{
     if(e%2 == 0)
        console.log(e);
    e++ ;
}while(e <=10)
    