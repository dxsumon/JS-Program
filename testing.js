let arr = [1,2,3,4,5];
let arr2 = [6, 7, 8, 9];

let arr3 = [];

console.log(...arr,...arr2);

for(let i = 0; i<6;i++)
{
    arr3.push(arr[i]);
    arr3.push(arr2[i]);
}

console.log(arr3);