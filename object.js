// let obj = {
//     brand:"bmw",
//     model: 2023,
//     color:"black"
// }
// let newColor = "color"
// console.log(obj.brand)
// // console.log(obj[newColor])

// let deleteProperty =delete obj.brand
// console.log(obj.brand,deleteProperty)

// obj.color = "brown"
// console.log(obj.color)

// **** Methods are some function that are declared inside object ****
// Example of Method:
// let person = {
//     ageCalc : function(birthyear){
//         let age = 2025 - birthyear
//         return age
//     }
// }
// console.log(`Current age is ${person.ageCalc(2005)}`)

// let person = {
//   firstName: "Harry",
//   lastName: "Ansari",
//   city: "Karachi",
//   birthYear: 2005,
//   education: "Web Developer",
//   getSummary: function () {
//     return `${this.firstName} ${this.lastName} lives in ${this.city}. His birth year is ${this.birthYear} and he is a ${this.education}`;
//   },
// };
// console.log(person.getSummary());

// Nested Objects
// let user = {
//   name: "Harry",
//   email: "harry@gmail.com",
//   phone: "032354545564",
//   address:{
//     city: "Karachi",
//     State: "Sindh"
//   }
// }
// console.log(user.hasOwnProperty("address"))
// console.log(user)

// Convert it into an Array
// let entries = Object.entries(user)
// console.log(entries)

// Shallow Copy
// let user2 = {...user}
// user2.name = "Abdul"
// user2.address.city="New York"
// console.log(user)

// Deep Copy
// let user2 = structuredClone(user)
// user2.address.city = "Edinburgh"
// console.log(user2)
// console.log(user)

// Destructuring of Objects
// let user = {
//   name: "Harry",
//   email: "harry@gmail.com",
//   phone: "032354545564",
//   address:{
//     city: "Karachi",
//     State: "Sindh"
//   }
// }
// let{address,name} = user
// console.log(address,name)

// // Destructuring of an Array
// let arr = ['harry',7, {name:"abdul"}]
// let [, item2] = arr
// console.log(item2)

