// JAVASCRIPT ARRAY & STRING TASKS


// TASK 1 – forEach()

console.log("TASK 1 OUTPUT");

let subjects = ["Maths", "Science", "English", "History"];

let result = subjects.forEach((sub,index)=>{
 console.log(`Subject ${index+1}: ${sub}`);
});

console.log("Return:", result);

OUTPUT:
Subject 1: Maths
Subject 2: Science
Subject 3: English
Subject 4: History
Return: undefined


// TASK 2 – map()

console.log("\nTASK 2 OUTPUT");

let prices=[100,200,300,400];
let gstPrices=prices.map(p=>p+p*0.10);
console.log(gstPrices);

OUTPUT:
[110,220,330,440]



// TASK 3 – filter()


console.log("\nTASK 3 OUTPUT");

let students=[
{name:"A",marks:45},
{name:"B",marks:75},
{name:"C",marks:35},
{name:"D",marks:85}
];

let passed=students.filter(s=>s.marks>50);
console.log(passed);


OUTPUT:
[{name:"B",marks:75},{name:"D",marks:85}]

// TASK 4 – find()


console.log("\nTASK 4 OUTPUT");

let firstPass=students.find(s=>s.marks>50);
console.log(firstPass);


OUTPUT:
{name:"B",marks:75}

// TASK 5 – reduce()


console.log("\nTASK 5 OUTPUT");

let cart=[
{item:"Shirt",price:1000},
{item:"Shoes",price:2000},
{item:"Watch",price:3000}
];

let total=cart.reduce((sum,c)=>sum+c.price*1.05,0);
console.log(total);


OUTPUT:
6300

// TASK 6 – some()


console.log("\nTASK 6 OUTPUT");

let numbers=[1,3,5,7,8];
console.log(numbers.some(n=>n%2===0));


OUTPUT:
true

// TASK 7 – every()


console.log("\nTASK 7 OUTPUT");

let ages=[22,25,19,30];
console.log(ages.every(a=>a>18));


OUTPUT:
true

// TASK 8 – sort()


console.log("\nTASK 8 OUTPUT");

let salaries=[50000,10000,70000,30000];
console.log([...salaries].sort((a,b)=>a-b));
console.log([...salaries].sort((a,b)=>b-a));


OUTPUT:
[10000,30000,50000,70000]
[70000,50000,30000,10000]

// TASK 9 – conversion


console.log("\nTASK 9 OUTPUT");

let arr=[10,20,30,40];
console.log(arr.toString());
console.log(arr.join("-"));


OUTPUT:
10,20,30,40
10-20-30-40

// TASK 10 – charAt


console.log("\nTASK 10 OUTPUT");

let word="Developer";
console.log(word.charAt(4));
console.log(word.charCodeAt(4));


OUTPUT:
l
108




// TASK 11 – slice()


console.log("\nTASK 11 OUTPUT");

let company="StacklyCompany";
console.log(company.slice(7));


OUTPUT:
Company



// TASK 12 – case


console.log("\nTASK 12 OUTPUT");

let userInput="javaScript";
console.log(userInput.toUpperCase());
console.log(userInput.toLowerCase());


OUTPUT:
JAVASCRIPT
javascript





// TASK 13 – trim()


console.log("\nTASK 13 OUTPUT");

let email="   naveen@gmail.com   ";
console.log(email.trim());


OUTPUT:
naveen@gmail.com

// TASK 14 – includes()


console.log("\nTASK 14 OUTPUT");

let message="Welcome to JavaScript Training";
console.log(message.includes("JavaScript"));


OUTPUT:
true

// TASK 15 – split()


console.log("\nTASK 15 OUTPUT");

let movie="spider-man-no-way-home";
console.log(movie.split("-"));


OUTPUT:
["spider","man","no","way","home"]


// TASK 16 – indexOf


console.log("\nTASK 16 OUTPUT");

let text="programming";
console.log(text.indexOf("m"));
console.log(text.lastIndexOf("m"));


OUTPUT:
6
7


// TASK 17 – replace()


console.log("\nTASK 17 OUTPUT");

let tech="I love python";
console.log(tech.replace("python","javascript"));


OUTPUT:
I love javascript




// TASK 18 – startsWith


console.log("\nTASK 18 OUTPUT");

let filename="report.pdf";
console.log(filename.startsWith("report"));
console.log(filename.endsWith(".pdf"));

OUTPUT:
true
true


// TASK 19 – repeat()


console.log("\nTASK 19 OUTPUT");

let star="*";
console.log(star.repeat(10));


OUTPUT:
**********

// FINAL TEAM CHALLENGE


console.log("\nFINAL TEAM CHALLENGE OUTPUT");

let employees=[
{name:"Naveen",salary:50000},
{name:"Arun",salary:30000},
{name:"Kiran",salary:70000}
];

console.log(employees.map(e=>({...e,name:e.name.toUpperCase()})));
console.log(employees.filter(e=>e.salary>40000));
console.log(employees.find(e=>e.salary>60000));
console.log(employees.reduce((sum,e)=>sum+e.salary,0));
console.log([...employees].sort((a,b)=>b.salary-a.salary));


OUTPUT:
Uppercase Names Array
Filtered >40000 Array
{name:"Kiran",salary:70000}
150000
Sorted Salary Descending
