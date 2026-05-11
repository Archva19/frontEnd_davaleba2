// 1.

let arr1 = [];

for (let i = 5; i < 15; i++){
    arr1.push(i);
}

console.log(arr1);

// 2.

let arr2 = [1,2,3,4,5];
console.log(arr2.reverse());

// 3.

let arr3 = [100, 2,3,9];
let min = arr3[0];

for (let i = 1; i <arr3.length; i++){
    if (arr3[i] < min){
        min = arr3[i];
    }
}

console.log(min);

// 4.

let arr4 = [1,2,3,4,5,6,7];

console.log(arr4.slice(2,5))

// 5.

let arr51 = [1,2];
let arr52 = [3,4];

console.log(arr51.concat(arr52));

// 6.

let arr6 =  [1,2,3,4,5,6,6,7,7];
let arr6new = [];

for (let i = 0; i < arr6.length; i++){
    if (!arr6new.includes(arr6[i])){
        arr6new.push(arr6[i]);
    }
}

console.log(arr6new);

// 7.

let arr7 = [1,2,3,4,5,6,7];

let arr7even = [];
let arr7odd = [];

for (let i = 0; i < arr7.length; i++){
    if (arr7[i] % 2 === 0) {
        arr7even.push(arr7[i]);
    } else {
        arr7odd.push(arr7[i]);
    }
}

console.log(arr7even, arr7odd);

// 8.

let arr8 = [1,2,3,4,5,6,7,-1,-2,-3,-4];

let posNum = 0;
let negSum = 0;

for (let i = 0; i < arr8.length; i++){
    if (arr8[i] > 0){
        posNum++;
    } else {
        negSum += arr8[i];
    }
}

console.log(posNum, negSum);


// 9.

let arr9 = [1, -2, 9, -7, 6];
let arr9inv = [];
for (let i = 0; i < arr9.length; i++){
    arr9inv.push(-arr9[i]);
}

console.log(arr9inv);

// 10.

let arr10 = [1,[2,[3]],[4]];
let arr10new = arr10.flat(Infinity);

console.log(arr10new);

// 11.

let fruits = ["apple", "banana", "orange", "kiwi"];

fruits.splice(1,1, "mango");
console.log(fruits);