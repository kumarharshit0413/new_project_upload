// console.log('Hello, World!');
// var v1 = 10;
// console.log('Value of v1:', v1);
// console.log('Type of v1:', typeof v1);
// console.log('v1='+v1);
// var v2 = 'Hello';
// console.log('Value of v2:', v2);
// console.log('Type of v2:', typeof v2);
// console.log('v2='+v2);
// var v3 = true;
// console.log('Value of v3:', v3);
// console.log('Type of v3:', typeof v3);
// console.log('v3='+v3);
// console.log(`Value of v1: ${v1}`);
// console.log(`Value of v2: ${v2}`);
// console.log(`Value of v3: ${v3}`); 
// console.log(`${v1*v1} ${v2} ${v3*v3}`);

// var name = 'Alice';
// console.log(`Hello, ${name}!`);
// console.log(name.length);
// console.log(name.toUpperCase());
// console.log(name.toLowerCase());
// console.log(name.substring(1, 4));  
// console.log(name.indexOf('i'));
// console.log(name.lastIndexOf('i'));
// console.log(name.includes('li'));
// console.log(name.startsWith('A'));
// console.log(name.endsWith('e'));
// console.log(name.replace('Alice', 'Bob'));

// var d= new Date();
// console.log('Current date and time:', d);
// console.log('Year:', d.getFullYear());
// console.log('Month:', d.getMonth() + 1); 
// console.log('Date:', d.getDate());
// console.log('Hours:', d.getHours());
// console.log('Minutes:', d.getMinutes());
// console.log('Seconds:', d.getSeconds());
// console.log(d.getDate());
// console.log(d.toLocaleDateString());
// console.log(d.toLocaleTimeString());
// console.log(d.toISOString());

// for(var i=0; i<5; i++){
//     console.log('Iteration:', i);
// }
// console.log(i);

// let fruits = ['Apple', 'Banana', 'Cherry'];
// for(let i=0; i<fruits.length; i++){
//     console.log('Fruit:', fruits[i]);
// }
// for(let fruit of fruits){
//     console.log('Fruit:', fruit);
// }
// for(let index in fruits){
//     console.log('Index:', index, 'Fruit:', fruits[index]);
// }

//in will always give the index and of will give the value of the array.

// var items = ['Item1', 'Item2', 'Item3'];
// items.forEach(function(item, index){
//     console.log('Index:', index, 'Item:', item);
// });
// console.log(items);
// items.push('Item4');//adds an item at the end of the array.
// console.log(items);
// items.splice(2,1,'NewItem');//2 is the index and 1 is the number of items to be removed and 'NewItem' is the item to be added.
// console.log(items);
// items.unshift('FirstItem');//adds an item at the beginning of the array.
// console.log(items);
// items.shift();//removes the first item of the array.
// console.log(items);
// items.pop();//removes the last item of the array.
// console.log(items);
// items.slice(1,2);//removes items from index 1 to index 2 (exclusive).
// console.log(items);
// items.splice(1,1);//removes 1 item from index 1.
// console.log(items);

// var e1={id:1,name:'Alice',job:'Developer',salary:50000};
// console.log('Employee ID:', e1.id);
// console.log('Employee Name:', e1.name);
// console.log('Employee Job:', e1.job);
// console.log('Employee Salary:', e1.salary);
// e1.salary=55000;
// console.log('Updated Employee Salary:', e1.salary);

// var employees=[
//     {id:1,name:'Alice',job:'Developer',salary:50000},
//     {id:2,name:'Bob',job:'Designer',salary:45000},
//     {id:3,name:'Charlie',job:'Manager',salary:60000}
// ];
// for(let emp of employees){
//     console.log(`Employee ID: ${emp.id}, Name: ${emp.name}, Job: ${emp.job}, Salary: ${emp.salary}`);
// }

// var employees=[
//     {id:1,name:'Alice',job:'Developer',salary:50000},
//     {id:2,name:'Bob',job:'Designer',salary:45000},
//     {id:3,name:'Charlie',job:'Manager',salary:60000}
// ];
// for(let emp of employees){
//     for(var i in emp){
//         console.log(`${i}=${emp[i]}`);
//     }
//     console.log('-------------------');
// }

// function isZero(num){
//     return num == 0;
// }
// var n=9;
// if(isZero(n)){
//     console.log('Number is zero');
// }   else{
//     console.log('Number is not zero');
// }

const add=(a,b)=>a+b;
console.log(add(5,3))

const square = x =>x*x
console.log(square(2))

const multiply =(a,b)=>{
    let result= a*b;
    console.log("inside function")
    return result;
}
console.log(multiply(10,20));

let fruits = ['Apple', 'Banana', 'Cherry'];
fruits.forEach(fruit => console.log(fruit));