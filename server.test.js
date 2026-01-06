// Write 3 unit tests for isSafeToHike.


// Write 1 integration test that sends a request to /check-weather using Node.js's native fetch (v22 supports it) and verifies the response.

import test, { describe } from 'node:test';
import assert from 'node:assert/strict';
import test, { describe } from 'node:test';

describe('isSafeToHike', () => {
    test('isSafeToHike returns safe for good conditions', () => {
        const result = isSafeToHike(20, 10);
        assert.deepStrictEqual(result, { safe: true, message: 'All conditions are good for hiking!' });
    });
    test('isSafeToHike returns not safe for low temperature', () => {
        const result = isSafeToHike(-5, 10);
        assert.deepStrictEqual(result, { safe: false, message: 'Too windy to hike!' });
    });
    test('isSafeToHike returns not safe for high wind speed', () => {
        const result = isSafeToHike(20, 60);
        assert.deepStrictEqual(result, { safe: false, message: 'Too windy to hike!' });
    });
    function isSafeToHike(temperature, windSpeed) {
        if (temperature < 0 || temperature > 35 || windSpeed > 50) {
            return { safe: false, message: 'Too windy to hike!' };
        }
        return { safe: true, message: 'All conditions are good for hiking!' };
    }
});

describe('Integration test for /check-weather', () => {
    test('POST /check-weather returns safe for good conditions', async () => {
        const response = await fetch('http://localhost:3000/check-weather', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ temperature: 20, windSpeed: 10 })
        });
        const result = await response.json();
        assert.deepStrictEqual(result, { safe: true, message: 'All conditions are good for hiking!' });
    });
});

