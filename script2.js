const namelist =["habiba" , "maria" , "retag" , "rahma" , "mariam" , "basmala" ];
let mathrandom = Math.random() * namelist.length ;
console.log(mathrandom);
let index = Math.floor(mathrandom)
console.log(index)
console.log(namelist[index])
const worklist = [{name: "Ali" , id: 200 , department: "acc"}, {name: "habiba" ,id: 201 , department: "prog"}, {name: "basmala" ,id: 202 , department: "ai"}];
console.log(typeof(worklist))
for (const employee of worklist) {
    console.log(employee.name)
    console.log(employee.id)
    console.log(employee.department)
    console.log("------------")
}
console.log(`my name is ${name} and my age is ${namelist[index]}`)