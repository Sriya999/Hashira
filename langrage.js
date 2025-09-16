const fs = require('fs');

// Change this filename to your test case file
const filename = 'testcase.json';

function decodeValue(value, base) {
    // Remove possible base prefixes, then convert from any base to decimal
    return parseInt(value, parseInt(base, 10));
}

function lagrangeInterpolation(x, y, x_point) {
    let n = x.length;
    let result = 0;

    for (let i = 0; i < n; i++) {
        let term = y[i];
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                term *= (x_point - x[j]) / (x[i] - x[j]);
            }
        }
        result += term;
    }
    return result;
}

function main() {
    const data = JSON.parse(fs.readFileSync(filename));
    const n = data.keys.n;
    const roots = [];
    const values = [];

    // Use only first k roots for the interpolation
    const k = data.keys.k;
    let usedRoots = 0;
    for (let key in data) {
        if (key === "keys" || usedRoots >= k) continue;
        const root = parseInt(key, 10);
        const base = data[key].base;
        const value = data[key].value;

        roots.push(root);
        values.push(decodeValue(value, base));
        usedRoots += 1;
    }

    // Find the constant term as P(0)
    const c = lagrangeInterpolation(roots, values, 0);
    console.log('Constant term (c):', c);
}

main();