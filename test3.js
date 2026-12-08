let animals = ["cat" , "dog" , "monkey" , "lion"]
let shapes = ["big" , "small" , "mediam" , "very large"]
let colors = ["black" , "red" , "blue" , "white"]
for(let i = 0 ; i< animals.length; i++)
{
    console.log(`animal: ${animals[i]}`);
    for(let o = 0 ; o< animals.length; o++)
    {
        console.log(`shape: ${shapes[o]}`);
    }
    for(let p = 0 ; p< animals.length; p++)
    {
        console.log(`colors: ${colors[p]}`);
    }
}
let name =prompt("Enter your name") 
function user(name){
    console.log(`hi , how are you ${name}`)
}
user(name);
pro(44,66,77);
function pro(price ,taxea, ads){
    let product =price + taxea;
    let result = product +ads;
    console.log(result);
}
pro(200,400,600);