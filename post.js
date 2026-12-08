const form =document.getElementById("myform");
form.addEventListener("submit" ,(event) => {
    event.preventDefault();
    console.log("form submittied!");
    const inputValue = event.target.querySelector("input").value;
    console.log("user enterd:", inputValue);
});
const prices = [100, 1000, 200, 300, 400];
const discounted = prices.map(prices => prices * 0.5);
const cheap = prices.filter(prices => prices <250);
const total = prices.reduce((sum , prices) => sum+ prices,0);
console.log(total);
class person{
constructor(name , price){
    this.name = name
    this.age = this.age;
}
greet()
{
console.log(`hello i am ${this.name}`);
}
};
let person1 =new person("yosra" , 25)
person1.greet()
class product{
constructor(name , price){
    this.name = name
    this.price = price;
}
display()
{
console.log(`product: ${this.name}, price: ${this.price}`);
}
};
let phone =new product("smartphone" , 1525)
phone.display()
import{sum}from "./ex.js"
sum();
x=4
y=5

