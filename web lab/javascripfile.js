
// var x = 3;
// let obj2 = [12,"ww",90]
//     document.writeln(2=="2")
// document.writeln(3==="2")
// let t = 90 ;
// if(t>= 100){
//     document.writeln("boiling")

// }    else if(t < 100 && t>= 60) {
//     document.writeln("hot")

//     }else if (t<60 && t>= 30 ){
//         document.writeln("warem")
//     }else{
//         document.writeln("cooled")
//     }
//     let temp=70;
//     var s;
//     if (temp>=100){
//         s="boiling"
//     }else {
//         s="not boiling"
//     }
//     s = (temp>100)? "boiling":"not bioling";
//     let day= 2;
//     switch(day){
//         case 1:
//         document.writeln("sunday")
//         break
//         case 2 :
//             document.writeln("monday")
//             break
//         case 3:
//         document.writeln("tuesday")
//         break
//         case 4 :
//             document.writeln("wensday")
//             default:
//             document.writeln("none")

  
//     }
//     for(var c=1; c<5 ;c++ ){
//         document.writeln(c);
//     }
//     var i = 0
//     while(i<5){
//         document.writeln(i);
//         i++; 
//     }
//     console.log(sum())
//     function sum(n1=4, n2=5){
//         var result = n1*n2
//         console.log(result)
//     }
//         // console.log( multipy(2,4))

// var y = function(){
//     console.log("this is y")
// }
// y()
// function callAnotherfn(Anotherfn){
//     console.log("this a fuctoin that calles another functoin ")
//     Anotherfn()
// }

// callAnotherfn(y)
// //callAnotherfn(()=> y { //
// //})//

// //for(let i = 0,i < 5 ; i++ ){
// //    var = 70 
// //
// //for (let i = 0; i<obj2;0){
//   //  let u =9 
//     //var z = 70 
//     //console.log(i);
// //}
// //console.log(z)
// //console.log(u)

// var arr= [100,200,300,400,500,"name",]
// console.log(arr[3])
// arr[7]= 900
// console.log(arr.length)
// arr.pop()
// console.log(arr)
// arr.push(40,50)
// console.log(arr)
// arr.shift()
// console.log(arr)
// arr.slice(4,0,"string")
// var arr1 = [10,20,30,40,50]
// console.log(arr1.lastIndexOf(4))
// var miniarr =arr1.slice(2,5)
// var arr2 = [1,2,3]
// var arr3 = [4,5,6]
// var nnewarr=arr2.concat(arr3)
// console.log(nnewarr)
// let ar1 = [1,2,3,4,5]
// let ar2= [6,7,8,9,10]
// let newarr = ar1.concat(ar2)
// console.log(newarr)
// let fruits = ["apple","banana","mango"] 
// let str = fruits.join(" & ")
// console.log(str)
// for(vari=0;i<fruits.length;i++){
//     console.log(fruits[i])
// }
// fruits.forEach(function(fruit){
//     console.log(fruit)
// })
// // fruit bascli is the the element) 
// for(var fruit of fruits){
//     console.log(fruit)
// }
// let ar4=["a","welcome","fine","line"]
// ar4.sort()
// let sortedarr = ar4.sort()
// console.log(sortedarr)
// arr5=[12,2,34,]
// console.log(arr5.sort((a,b) => a-b))
// console.log(arr5.sort((a,b) => b-a))
// var obj1 =document.getElementById("demo")
// console.log(obj1)
// var obj22 =document.getElementsByClassName("child")[1]
// console.log(obj22) 
// var obj3 =document.getElementsByTagName("h2")[2]
// console.log(obj3)
// var obj5 =document.querySelector(".child")
// console.log(obj5)
// let element1=document.createElement("div")
// let text = document.createElement("text")
// element1.appendChild("text")
// document.body.appendChild(element1)
// Person object
// let person = {
//     name: "mohamed",
//     age: "20",
//     hello: function () {
//         console.log("hello " + this.name);
//     }
// };

// person.name = "nemo";
// console.log(person);

// delete person.age;
// console.log(person);

// console.log(Object.keys(person));
// console.log(Object.values(person));
// console.log(Object.entries(person));

// let person1 = {};
// Object.assign(person1, person, { job: "engineer" });
// console.log(person);

// for (var key in person1) {
//     console.log(key + " the value is " + person1[key]);
// }

// function Person2(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }

// let p11 = new Person2("adam", 16, "cs");
// console.log(p11);

// let p222 = new Person2("mai", 45, "cyber");
// console.log(p222);

// function Animal(name) {
//     this.name = name;
// }
// Animal.prototype.speak = function () {
//     console.log(this.name + " makes a sound");
// };

// console.log(Animal.prototype);

// function Dog(name) {
//     this.name = name;
// }
// Dog.prototype = Object.create(Animal.prototype);
// Dog.prototype.constructor = Dog;
// Dog.prototype.speak = function () {
//     console.log(this.name + " barks");
// };

// let d = new Dog("puppy");
// d.speak();


// class Animal2 {
//     constructor(name) {
//         this.name = name;
//     }
//     speak() {
//         console.log(this.name + " makes a sound");
//     }
// }

// class Dog1 extends Animal2 {
//     constructor(name, type) {
//         super(name);
//         this.type = type;
//     }

//     speak() {
//         console.log(this.name + " barks");
//     }

//     getInfo() {
//         console.log(this.name + " " + this.type);
//     }
// }

// let d1 = new Dog1("bruno", "bulldog");
// d1.getInfo();

// let str7 = JSON.stringify(person1);
// console.log(str7);

// let obj = JSON.parse(str7);
// console.log(obj);

function run(fn){
    fn()
}
run (function(){
    console.log("this is run function")
});