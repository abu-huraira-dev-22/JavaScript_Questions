// Practice Question 
// let person = {
//   name:"Harry",
//   age: 20,
//   city: "Karachi"
// }
// person.email = "harry@gmail.com"
// delete person.city
// for(let keys in person){
//   console.log(`Value of ${keys} is ${person[keys]}`)
// }

// Practice Question
// 2. Create a function that takes an Object with firstName, middleName, lastName properties and returns the full name.

// let obj = {
//   firstName : "Abu",
//   middleName: "Huraira",
//   lastName: "Ansari"
// }

// let convertFullName = (param)=>{
//   return `${param.firstName} ${param.middleName} ${param.lastName}`
// }
// let fullName = convertFullName(obj)
// console.log(fullName)

// Write a function that takes object and returns the number of properties in an object.
// let obj = {
//   name:"Harry",
//   age:20,
//   city:"Karachi"
// }
// let keys = Object.keys(obj).length
// console.log(keys)

4.
// Write a function that retums an array of names of use who have the role "admin"
// let arr = [
//   {name:"Harry",role:"super admin"},
//   {name:"John",role:"admin"},
//   {name:"Abdul",role:"admin"},
//   {name:"Adam",role:"user"},
// ]

// function filterArray(arr,role){
//   let filteredItem = arr.filter((item)=>{
//     return item.role === role
//   })
//   let result = filteredItem.map((item)=>{
//     return item.name
//   })
//   return result
// }
// let result = filterArray(arr,"admin")
// console.log(result)

// Write a function searchProducts(products, keyword) that retums an array of products whose name
// includes the given keyword (case-insensitive).
// let products = [
//     {id:1, name: "Samsung Galaxy S24"},
//     {id:2, name: "Iphone 17"},
//     {id:3, name: "Redmi 12"},
// ]

// function search(product, search){
//     let filterArray = product.filter(item=>{
//         return item.name.toLowerCase().includes(search.toLowerCase())
//     })
//     return filterArray
// }
// let filterArray = search(products, "ip")
// console.log(filterArray)

// Write a function groupByPost(comments) that retums an object grouping comments by postld:
const comments = [
    {postId: 1, comment:"Great Post!"},
    {postId: 2, comment:"Thanks!"},
    {postId: 3, comment:"Very Helpful"},
    {postId: 3, comment:"Very Good"},
]

function groupByPost(comments){
    let grouped = {}
    comments.forEach(obj => {
        if(grouped.hasOwnProperty(obj.postId)){
            grouped[obj.postId].push(obj.comment)
        }
        else{
            grouped[obj.postId] = [obj.comment]
        }
    });
    console.log(grouped)
}
groupByPost(comments)