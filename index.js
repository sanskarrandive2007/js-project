// let name = "Omkar";
// let age = 20;
// age = 30;
// console.log(name, "Age is :" ,age);

// let num = 123456789123455827242984n;
// console.log(num);

// let x = null;
// console.log(x);


// const id1 = Symbol("id"); // Symbol Unique Value Created
// const id2 = Symbol("id");
// console.log(typeof id1);




// let obj = {
//     name: "omkar",
//     age : 18,
//     gender : "male"
// };

// let p = function add(){
//     console.log("Hello World");
// }
// console.log(typeof p);

// let z = "";
// let y = 123;
// let vik = 65;
// console.log(vik, "is", y);

// console.log(Number(true));
// console.log(Number(false));
// console.log(String(true));
// console.log(typeof String(true));

// console.log(Boolean(-10)); // true
// console.log(Boolean(10)); // true
// console.log(Boolean(0)); // false
// console.log(Boolean("")); // false
// console.log("Rohit" >= "Mohit"); // true

// let ab = 345.987;
// console.log(ab.toFixed(2)); // typeof string

// let c = new Number(20); // create a number
// console.log(typeof c); // object

// console.log(Math.max(1,12,13,45));
// console.log(Math.min(1,12,13,45));


// const now = new Date();
// console.log(now.toString()); 
// console.log(now.toLocaleString());
// console.log(now.getDay());
// console.log(now.getDate());
// console.log(now.getFullYear());
// console.log(now.getMonth()); // month start with 0 

// const nxw = new Date(2026,6,14,8,25,16,92); // to create a date
// console.log(nxw.toString());  

// const now = Date.now();
// console.log(now.toString());


// const dates = new Date(1784030740512);
// console.log(dates.toString());


// let arr = [10,20,30,40,50];
// for(let num of arr){
//     console.log(num);
// }

// const arr1 = [10,5,92,33,45];
// arr1.sort((a,b) => a - b);
// console.log(arr1);

// const arr2 = [10,5,92,33,45];
// arr2.sort((a,b) => b - a);
// console.log(arr2);





// const arr3 = [10,20,30,20,92,2,2];
// console.log(arr3);

// const s1 = new Set(arr3); // duplicate value are delete and only unique value are present
// console.log(s1);
// console.log(s1.has(92)); // check karne ke liye hai value hai ya nahi



console.log("Hello ISRO");
const newE = document.createElement("h2");
console.log(newE);
newE.textContent = "Hello DRDO";
newE.id = "second";

const ele = document.getElementById("first");
ele.before(newE);

const newE2 = document.createElement("h2");
newE2.textContent = "Kya haal chaal";
newE2.id = "third";
console.log(newE2);

newE.style.backgroundColor = "Red";

// const list1 = document.createElement("li");
// list1.textContent = "milk";

// const list2 = document.createElement("li");
// list2.textContent = "Halwa";

// const list3 = document.createElement("li");
// list3.textContent = "Cake";


// const list = document.getElementById("listing");
// list.append(list1);
// list.prepend(list2);
// list.append(list3);

const arr = ["milk", "Halwa", "Cake"];

const list = document.getElementById("listing");
for(let num of arr){
    const list1 = document.createElement("li");
    list1.textContent = num;
    list.append(list1);
}

const s1 = document.getElementById("first");
s1.remove();

