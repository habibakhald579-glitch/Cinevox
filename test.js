 window.prompt("enter your name")
//تحويل النص لرقم
console.log(+"5")//اضيف بلس قبل النص
console.log(Number("5")) // المشكله في الاتنين دول لو في نص كلامي جمب الرقم مبيعرفش يتعامل و بيكتب NAN 
// الحل
console.log(parseInt("5 habiba")) //مينفعش يكون في نص قبل الرقم
console.log(parseFloat("5.7")) //عشان لو معايا رقم عشري
//تحويل الرقم لنص
let x =100;
console.log( String(x))
console.log( x.toString())
console.log(Math.sqrt(4)) //دا بيطلع الجزر
console.log(Math.pow(2,3)) // دا ضرب البور الرقم الاول الbase و التاني البور
console.log(Number.MAX_VALUE)
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER)
console.log(Number.isSafeInteger(55555555555555555))
console.log(Number.isInteger("4"))
console.log(Number.isNaN("4"))

