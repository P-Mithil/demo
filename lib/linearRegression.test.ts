
import { computeCost, computeGradients, runGradientDescent } from './linearRegression';
import { salesRevenue } from './datasets';

describe('Linear Regression Logic', () => {

    // Test 1: Simple cost calculation
    test('computeCost returns 0 for perfect fit', () => {
        const data = [{ x: 1, y: 1 }, { x: 2, y: 2 }];
        // y = 1x + 0
        const cost = computeCost(data, 0, 1);
        expect(cost).toBeCloseTo(0);
    });

    test('computeCost returns correct MSE', () => {
        const data = [{ x: 1, y: 2 }, { x: 2, y: 4 }];
        // line y = 1x + 0 -> preds [1, 2] -> errors [1, 2] -> sq [1, 4] -> sum 5 -> mse 5/(2*2) = 1.25
        const cost = computeCost(data, 0, 1);
        expect(cost).toBeCloseTo(1.25);
    });

    // Test 2: Gradients
    test('computeGradients points downhill', () => {
        const data = [{ x: 1, y: 1 }];
        // Current: y = 2x + 0 -> pred 2 at x=1. Actual y=1. Error = 1.
        // dJ/db0 = (1/m) * error = 1
        // dJ/db1 = (1/m) * error * x = 1 * 1 = 1
        const { dBeta0, dBeta1 } = computeGradients(data, 0, 2);
        expect(dBeta0).toBeGreaterThan(0); // Should be positive (slope is too high)
        expect(dBeta1).toBeGreaterThan(0); // Should be positive
    });

    // Test 3: Run Training
    test('runGradientDescent reduces cost over iterations', () => {
        const data = salesRevenue.data; // real dataset
        const snapshots = runGradientDescent(data, { learningRate: 0.0001, iterations: 10 });

        expect(snapshots.length).toBe(11); // 0 + 10 iterations

        const firstCost = snapshots[0].cost;
        const lastCost = snapshots[10].cost;

        expect(lastCost).toBeLessThan(firstCost);
    });
});
