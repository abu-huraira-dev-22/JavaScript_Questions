let arr = ["Ironman","Batman","Superman","Flash"]
let arr2 = ['Aquaman', "Spiderman"]
let arr3 = [...arr,...arr2]
console.log(arr3)
function rest(...array){
    return array
}
console.log(rest(...arr,...arr2))