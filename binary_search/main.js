let array = Array.from({length: 100}, (_, i) => i + 1);
array = array.sort((a, b) => a - b);
console.log(array);
let min = 0;
let max = array.length - 1;
let search = 90;
let mid;
let found = false;

while(min <= max){
    mid = Math.floor((min + max) / 2);

    if(array[mid] === search){
        found = true;
        break;
    }
    else if(array[mid] < search){
        min = mid + 1;
    }
    else{
        max = mid - 1;
    }
}

if(found){
    console.log("El valor está en la posición: " + mid);
} else {
    console.log("El valor no se encuentra en el array");
}
