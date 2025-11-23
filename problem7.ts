function getUniqueValues(arr1: (string | number)[], arr2: (string | number)[]): (string | number)[] {
    const result: (string | number)[] = [];

    for (const value of arr1) {
        if (!result.includes(value)) {
            result.push(value);
        }
    }

    for (const value of arr2) {
        if (!result.includes(value)) {
            result.push(value);
        }
    }

    return result;
}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
console.log(getUniqueValues(array1, array2));