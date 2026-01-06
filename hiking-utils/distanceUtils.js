export function kmToMeters(number) {
    if (typeof number !== 'number' || isNaN(number))
        throw new Error('Input must be a valid number');
    if (number < 0)
        throw new Error('Distance cannot be negative');
    return number * 1000;
}


export function caloriesBurned(weightInKg, distanceInKm) {
    if (typeof weightInKg !== 'number' || isNaN(weightInKg) || weightInKg <= 0)
        throw new Error('Weight must be a positive number');
    if (typeof distanceInKm !== 'number' || isNaN(distanceInKm) || distanceInKm < 0)
        throw new Error('Distance must be a non-negative number');
    return weightInKg * distanceInKm * 1.036;
}