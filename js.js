// let a=5;
// let b=3;
// let sum=a+b;
// console.log("a+b=",sum);




// let age=25;
// if(age>=18){
//     console.log("Vote");
// }
// else {
//     console.log("Not Vote");
// }



// let n=5;
// if(n%2==0){
//     console.log("Even");

// }
// else {
//     console.log("Odd");
// }




// let sum = 0;
// for (let i=1; i>=0; i++) {
// console.log("Hello World!");
// sum = sum + i;
// console.log("sum = ",sum);
// }




// let i=1;
// while(2>=i){
//     console.log("Hello World!");
// }



// let i=1;
// do {
//     console.log("Hello World!");
//     i++
// } while(i<=10);




// 





// let student = {
//     name: "Rahul",
//     age: 20,
//     cgpa: 7.5,
//     ispass: true,
// };
// for (let key in student){
//     console.log(" value=", student[key]);
// }




// let str = "Sanskar";
// console.log(str[0]);


// let marks = [85,86,45,43];
// for(let idx=0; idx<marks.length; idx++){
//     console.log("marks=",marks[idx]);
// }
   





// let marks=[76,86,93,12];
// let sum=0;
// for(let val of marks){
//     sum += val;
// }
// console.log(sum);
// let avg= sum/marks.length;
// console.log("Average=",avg);







// function myFunction(msg){
//     console.log(msg);

// }
// myFunction("Hello World");



// function sum(x,y){
//     s=x+y;
//     console.log("before return");
//     return s;
// }
// let r=sum(5,3);
// console.log(r);
// let





// const arrowMul =(a,b) => {
//  console.log(a*b);
// }

// const printHello = () => {
//     console.log("Hello World!");
// }




// let Array=["pune","mumbai","delhi"];
// Array.forEach((city) => {
//     console.log(city.toUpperCase());
// });




// let nums=[1,2,3,4,5];
// nums.map((val) => {
//     console.log(val);
// } );




// let num=[1,2,3,4,5];
// let newArray=num.map((val) => {
//     return val;
// });





// let arr=[1,2,3,4,5];

// let evenarr=arr.filter((val) => {
//     return val %2 === 0;
// });
// console.log(evenarr);







// const student = {
//     fullname : "Sanskar Randive",
//     marks:99.4,
//     printmarks: function () {
//         console.log("marks =",this.marks);
//     }

// }


// const employee = {
//     calTax() {
//         console.log("tax rate is 10%");
//     }
// }






// class car {
//     start() {
//         console.log("car started");

//     }
//     stop() {
//         console.log("car stopped");
//     }

//     setbrand(brand) {
//         this.brandname = brand;
//     }
// }
// let fortuner = new Toyotacar();
// let lexus = new toyotacar();









// console.log("one");
// console.log("two");
// console.log("three");

// function hello() {
//     console.log("hello");
// }
// setTimeout(hello, 2000);

// function sum(a,b) {
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }

// let age=19;
// if(age>=18){
//     if(age>=60){
//         console.log("senoir");
//     }
//     else {
//         console.log("junior");
//     }
    
// }
// else {
//         console.log("child");
//     }

    // function getData(dataId) {
    //     console.log("data",dataId);
    // }




    // let promise = new Promise((resolve, reject) => {
    //     console.log("I am a promise");
    //     reject("Promise rejected");
    // });


    






    // let boxex=document.querySelectorAll(".box");
    // let resetbtn=document.querySelector("#resetbtn");

    // let trunO=true;

    // const winPatterns=[
    //     [0,1,2],
    //     [0,3,6],
    //     [0,4,8],
    //     [1,4,7],
    //     [2,5,8],
    //     [2,4,6],
    //     [3,4,5],
    //     [6,7,8],
    // ];

    // boxex.forEach((box) => {
    //     box.addEventListener("click", () => {
    //         console.log("box was clicked");
    //         if(turnO) {
    //             box.innerText = "O";
    //             turnO = false;

    //         } else {
    //             box.innerText ="X";
    //             turnO = true;

    //         }
    //         box.disabled = true;

    //         checkWinner();
    //     })
    // })





//     <input type="text" id="name">
// <button onclick="formatName()">Click</button>

// <script>
// function formatName() {
//   let FullName = document.getElementById("name").value;
//   console.log(FullName.toUpperCase());
//   console.log(FullName.toLowerCase());
//   console.log(FullName.length);
// }
// </script>





// let password= prompt("Enter your password");
// console.log(password.length);

// if(password.length < 6 ){
//     console.log("weak");
// } else if (password.length >= 6 && password.length <=9) {
//     console.log("medium");
//  } else {
//     console.log("strong");
//  }











let countA = 0;
let countB = 0;
let countC = 0;

document.getElementById("voteA").onclick = function () {
    countA++;
    updateLeader();
};

document.getElementById("voteB").onclick = function () {
    countB++;
    updateLeader();
};

document.getElementById("voteC").onclick = function () {
    countC++;
    updateLeader();
};

function updateLeader() {
    let leader = "Tie";

    if (countA > countB && countA > countC) {
        leader = "Option A";
    } else if (countB > countA && countB > countC) {
        leader = "Option B";
    } else if (countC > countA && countC > countB) {
        leader = "Option C";
    }

    document.getElementById("result").innerText =
        leader + ` (A:${countA} B:${countB} C:${countC})`;
}

