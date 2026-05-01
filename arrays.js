// Left Rotation by 1
// let arr = [1,2,3,4,5]
// let copy = arr[0]
// for(let i = 0;i<arr.length-1;i++){
//     arr[i] = arr[i+1]
// }
// arr[arr.length-1] = copy
// console.log(arr)

// Right Rotation by 1
// let arr = [1,2,3,4,5]
// let copy = arr[arr.length-1]
// for(let i=arr.length-1;i>0;i--){
//     arr[i] = arr[i-1]
// }
// arr[0] = copy
// console.log(arr)

// Left Rotation by k value
// let arr = [1,2,3,4,5]
// let k = 5;
// k = k%arr.length
// let count = 0
// for(let i = 0;i<k; i++){
//     count++;
//     let copy = arr[0]
//     for(let j =0; j<arr.length-1;j++){
//         arr[j] =arr[j+1]
//     }
//     arr[arr.length-1] = copy
// }
// console.log(arr)
// console.log(count)

//
// let arr = [1,2,3,4,5]
// let tSecond Method and effective method of left rotation by k value emp = new Array(arr.length)
// let k = 3
// k = k%arr.length
// for(let i = 0; i<arr.length;i++){
//     temp[i] = arr[(i+k)% arr.length]
// }
// console.log(temp)

// Second Method and effective method of right rotation by k value
// let arr = [1,2,3,4,5]
// let temp = new Array(arr.length)
// // let k = Number(prompt("Enter the value of k"))
// let k =1
// k = k%arr.length
// for(let i = 0; i<arr.length;i++){
//     temp[(i+k)%arr.length] = arr[i]
// }
// console.log(temp)

// Reverse an Array
// let arr = [1, 2, 3, 4, 5];
// let k = 3;
// k = k % arr.length;
// reverse(0, k - 1);
// reverse(k, arr.length - 1);
// reverse(0, arr.length - 1);
// function reverse(i, j) {
//   while (i < j) {
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     i++;
//     j--;
//   }
// }
// console.log(arr);

// var removeDuplicates = function(nums) {
//   let j = 1;

//   for (let i = 0; i < nums.length - 1; i++) {
//     if (nums[i] !== nums[i + 1]) {
//       nums[j] = nums[i + 1];
//       j++;
//     }
//   }

//   return j;
// };
// let nums = [1, 1, 2, 2, 3, 4, 4];
// let length = removeDuplicates(nums);
// console.log(length);
// console.log(nums.slice(0, length));

// Insert element in an array
// function insertEl() {
//   let data = [11, 34, 43, 67, 55, 90, 7];
//   let newEl = document.getElementById("newEl").value;
//   parseInt(newEl)
//   let position = document.getElementById("position").value;
//   parseInt(position)
//   for (let i = data.length - 1; i >= 0; i--) {
//     if (i >= position) {
//       data[i + 1] = data[i];
//       if (i === position) {
//         data[i] = newEl;
//       }
//     }
//   }
//   console.log(data);
// }

// Merge Two array with while loop
// let data1 = [11, 22, 34, 49, 51, 60];
// let data2 = [8, 9, 10];
// let data3 = [];
// let d1 = 0;
// let d2 = 0;
// let d3 = 0;
// while (d1 < data1.length && d2 < data2.length) {
//   if (data1[d1] < data2[d2]) {
//     data3[d3] = data1[d1];
//     d1++;
//   } else {
//     data3[d3] = data2[d2];
//     d2++;
//   }
//   d3++;
// }
// while (d1 < data1.length) {
//   data3[d3] = data1[d1];
//   d1++;
//   d3++;
// }
// console.log(data3);

// Array Sorting
// let data = [33,23,12,40,100,98,84,66]
// for(let i =0;i<data.length;i++){
//   for(let j=0;j<data.length;j++){
//     if(data[j]>data[j+1]){
//       let temp = data[j]
//       data[j] = data[j+1]
//       data[j+1] = temp
//     }
//   }
// }
// console.log(data)

// Merge Sorted Array
// let arr1 = [2,5,6]
// let arr2 = [1,3,4,7,8]
// let merge = new Array(arr1.length + arr2.length)
// let i = j= k =0
// while(i<arr1.length && j<arr2.length){
//   if(arr1[i]<arr2[j]){
//     merge[k++] = arr1[i++]
//   }
//   else{
//     merge[k++] = arr2[j++]
//   }
// }

// while(j<arr2.length){
//   merge[k++] =arr2[j++]
// }
// while(i<arr1.length){
//   merge[k++] =arr1[i++]
// }
// console.log(merge)

// let arr = [10, 3, 52, 71, 11, 22];
// arr.sort()
// console.log(arr)
// for (let i = 0; i < arr.length; i++) {
//   for (let j = 0;j< arr.length; j++) {
//     if (arr[j] > arr[j + 1]) {
//       let temp = arr[j];
//       arr[j] = arr[j + 1];
//       arr[j + 1] = temp;
//     }
//   }
// }
// console.log(arr);

// let text ="I am muhammad hammad raza. My mother call me as muhammad hammad and my father call me hammad";
// console.log(text.replaceAll(" hammad", " sufiyan"));

// let marks = [88, 90,91, 32, 99, 73,11]
// let toppers =marks.filter((value)=>{
//   return value>90
// })
// console.log(toppers)

// Take a number n as input from user. Create an array of numbers from 1 to n.
// let num = 5
// let arr = []
// for(let i = 1;i<num; i++){
//   arr[i -1] = i
// }
// console.log(arr)

// let sum =arr.reduce((prev,curr)=>{
//   return prev * curr
// })
// console.log(sum)

// let arr = [10, 11, 8,88]
// let found = arr.find((element)=>
//   element > 10
// )
// console.log(found)

// const shoppingCart = [
//   {
//     itemName: "JavaScript",
//     price: 999,
//   },
//   {
//     itemName: "Web Development",
//     price: 2999,
//   },
//   {
//     itemName: "App Development",
//     price: 9500,
//   },
// ];

// const priceToPay = shoppingCart.reduce((acc,item)=> acc + item.price,0 )
// console.log(priceToPay)

const cart = [
    {
        item: "daal",
        price: 180
    },
    {
        item: "rice",
        price: 1580
    },
    {
        item: "sugar",
        price: 1800
    },
    {
        item: "masala",
        price: 120
    },
    {
        item: "ketchup",
        price: 500
    },
]

const totalPrice = cart.reduce(function(initialValue, item) {
    return (initialValue?.price ?? initialValue) + item.price
})
console.log(totalPrice)