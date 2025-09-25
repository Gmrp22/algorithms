array = [1,2,3,4,5,6,7,8,9,10]

max = len(array) - 1
min = 0
search = int(input("Enter a number to search: "))
found = False
for index in array:
    mid = (max + min) // 2
    if array[mid] == search:
        found = True
        break
    elif array[mid] < search:
        min = mid + 1
    elif array[mid] > search:
        max = mid - 1

if found:
    print(search, "found at index", mid)
else:   
    print(search, "not found")