#find the smallest element in the list

def find_smallest(arr):
    smallest = arr[0]
    smallest_index = 0
    for i in range(1, len(arr)):
        if arr[i] < smallest:
            smallest = arr[i]
            smallest_index = i
    return smallest_index

def selection_sort(arr):
    new_arr = []
    while len(arr) > 0:
        smallest_index = find_smallest(arr)
        new_arr.append(arr.pop(smallest_index))
    return new_arr

# Prueba
print(selection_sort([5, 3, 6, 2, 10]))



def selection_sort_inplace(arr):
    for i in range(len(arr)):
        smallest = arr[i]
        smallest_index = i
        for j in range(i + 1, len(arr)):
            if arr[j] < smallest:
                smallest = arr[j]
                smallest_index = j
        if smallest<arr[i]:
            arr[i], arr[smallest_index] = arr[smallest_index], arr[i]
    return arr
