function find_smallest(arr) {
  let smallest = arr[0];
  let smallest_index = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
      smallest_index = i;
    }
  }
  return smallest_index;
}

function selection_sort(arr) {
  let new_arr = [];
  while (arr.length > 0) {
    let smallest_index = find_smallest(arr);
    new_arr.push(arr.splice(smallest_index, 1)[0]);
  }
  return new_arr;
}

// Prueba
console.log(selection_sort_inplace([5, 3, 6, 2, 10]));

function selection_sort_inplace(arr) {
  for (let i = 0; i < arr.length; i++) {
    let smallest_index = i;
    let smallest = arr[i];
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < smallest) {
        smallest = arr[j];
        smallest_index = j;
      }
    }
    if (smallest < arr[i]) {
      arr[smallest_index] = arr[i];
      arr[i] = smallest;
    }
  }
  return arr;
}


