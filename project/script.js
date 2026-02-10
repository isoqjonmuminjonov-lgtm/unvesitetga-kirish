// var reslut = prompt ("ismingiz nima").trim()
// var reslut = prompt ("yoshingiz nechchida").trim()
// console.log("ismingiz,yoshingiz nechchida")




var ism = prompt("Ismingiz nima").trim();
console.log("salom" + " " + {ism} + " " + "yaxshimisiz");
if(ism==""){
    alert("ismingizni kiritmadingiz")
    var ism = prompt("Ismingiz nima").trim();
    
    
}else if (ism.length <= 3) {
    alert("ism juda kam")

    var ism = prompt("Ismingiz nima").trim();
}
var nimaga = prompt("universitutga kirmoqchimisiz")
var nimaga = prompt("alicodda o'qishni istaysizmi")

if(nimaga.length <=3) {
    alert("Siz kam malumot kiritdingiz, 3ta harfdan ko'p bo'lsin")
    
}else{
    alert("juda yaxshi")
}
console.log(nimaga.replaceAll("universitet", "alicode"));


