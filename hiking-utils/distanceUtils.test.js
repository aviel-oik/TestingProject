// assert.ok(value)                   // value est truthy
// assert.strictEqual(a, b)           // ===
// assert.notStrictEqual(a, b)        // !==
// assert.deepStrictEqual(obj1, obj2) // objets / tableaux
// assert.throws(() => fn())          // doit lancer une erreur

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import { kmToMeters, caloriesBurned } from './distanceUtils.js';

describe('kmToMeters', () => {
    test('kmToMeters converts kilometers to meters', () => {
        assert.strictEqual(kmToMeters(1), 1000);
        assert.strictEqual(kmToMeters(0), 0);
        assert.strictEqual(kmToMeters(2.5), 2500);
    });
    test('kmToMeters throws error for negative input', () => {
        assert.throws(() => kmToMeters(-1));
    });
    test('kmToMeters throws error for non-numeric input', () => {
        assert.throws(() => kmToMeters('a string'), {
            name: 'Error',
            message: 'Input must be a valid number'
        });
        assert.throws(() => kmToMeters(null), {
            name: 'Error',
            message: 'Input must be a valid number'
        });
        assert.throws(() => kmToMeters(undefined), {
            name: 'Error',
            message: 'Input must be a valid number'
        });
    });
});

describe('caloriesBurned', () => {
    test('caloriesBurned calcul estimated calories burned', () => {
        assert.strictEqual(caloriesBurned(70, 5), 362.6)
    })
    test('caloriesBurned throws error for non-positive weight', () => {
        assert.throws(() => caloriesBurned(0, 5));
        assert.throws(() => caloriesBurned(-70, 5));
    })
    // test('caloriesBurned calcul estimated calories burned with decimal distance', () => {
    //     assert.strictEqual(caloriesBurned(70, 3.5), 253.82)
    // })
});

