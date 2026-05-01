// Q1: Print all user names.
// Q2: Print ages greater than 22.
// const users = [
//     {name: "Harry",age:21},
//     {name: "John",age:24}
// ]

// users.forEach(function(ele){
//     console.log(ele.name)
//     if(ele.age >22){
//         console.log(ele.age)
//     }
// })

// Q1: Increase the marks of the student with id = 1 by +10.
// const students = [
//   { id: 1, marks: 50 },
//   { id: 2, marks: 80 }
// ];

// students.forEach(function(ele){
//     if(ele.id === 1){
//         ele.marks = ele.marks + 10
//     }
//     console.log(ele)
// })

// Remove the task with id = 2 from the array.
// const tasks = [
//   { id: 1, task: "Exercise" },
//   { id: 2, task: "Study" },
//   { id: 3, task: "Sleep" }
// ];

// const remove = tasks.filter(function(ele){
//     return ele.id !== 2
// })
// console.log(remove)

// Return a new array that contains only those employees whose salary is greater than 40,000.
// const employees = [
//   { name: "Awais", salary: 50000 },
//   { name: "Ahmed", salary: 30000 },
//   { name: "Zain", salary: 80000 },
//   { name: "Babar", salary: 25000 }
// ];

// const salary = employees.filter(function (ele){
//     return ele.salary > 40000
// })
// console.log(salary)

// Find the first post where liked is true.
// const posts = [
//   { id: 1, liked: false },
//   { id: 2, liked: true },
//   { id: 3, liked: false }
// ];

// let find_post = posts.find(function(post){
//     return post.liked === true
// })
// console.log(find_post)

// Q: Check if an item with id = 2 exists in the cart.
// const cart = [
//   { id: 1, item: "Laptop" },
//   { id: 2, item: "Mouse" },
//   { id: 3, item: "Keyboard" }
// ];

// const cart_item = cart.some(function(item){
//     return item.id === 2
// })
// console.log(cart_item)

// Question 7 — Convert Array of Objects to Array of Values
// const people = [
//   { name: "Awais", city: "Karachi" },
//   { name: "Usman", city: "Lahore" },
//   { name: "Ali", city: "Islamabad" }
// ];

// const names = people.map(function(person){
//     return person.name
// })
// console.log(names)

// Q: Group the orders by their status property.

// const orders = [
//   { product: "Mobile", status: "delivered" },
//   { product: "Laptop", status: "pending" },
//   { product: "Tablet", status: "delivered" },
//   { product: "Camera", status: "pending" }
// ];

const orders = [
  { product: "Mobile", status: "delivered" },
  { product: "Laptop", status: "pending" },
  { product: "Tablet", status: "delivered" },
  { product: "Camera", status: "pending" }
];

const grouped = {};

orders.forEach(function(order){
  if(!grouped[order.status]){
    grouped[order.status] = []
  }
  grouped[order.status].push(order)
})
console.log(grouped)

