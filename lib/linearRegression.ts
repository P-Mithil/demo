import { DataPoint } from './datasets';

export interface ModelParams {
    beta0: number; // Intercept
    beta1: number; // Slope
}

export interface Snapshot {
    iter: number;
    beta0: number;
    beta1: number;
    cost: number;
}

export interface TrainingConfig {
    learningRate: number;
    iterations: number;
}

// Stats helper
function getStats(values: number[]) {
    const m = values.length;
    const mean = values.reduce((a, b) => a + b, 0) / m;
    const variance = values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / m;
    const std = Math.sqrt(variance);
    return { mean, std };
}

/**
 * Computes prediction for a single x value
 */
export function predict(x: number, beta0: number, beta1: number): number {
    return beta0 + beta1 * x;
}

/**
 * Computes Mean Squared Error (MSE) cost function
 * J(β0, β1) = (1/(2*m)) * Σ(ŷ_i - y_i)^2
 */
export function computeCost(data: DataPoint[], beta0: number, beta1: number): number {
    const m = data.length;
    if (m === 0) return 0;

    let sumSquaredError = 0;
    for (let i = 0; i < m; i++) {
        const pred = predict(data[i].x, beta0, beta1);
        const error = pred - data[i].y;
        sumSquaredError += error * error;
    }

    return sumSquaredError / (2 * m);
}

/**
 * Runs batch gradient descent with automatic feature scaling (Z-score normalization)
 * Returns snapshots with parameters DENORMALIZED back to original scale.
 */
export function runGradientDescent(data: DataPoint[], config: TrainingConfig): Snapshot[] {
    const snapshots: Snapshot[] = [];
    const m = data.length;
    if (m === 0) return [];

    // 1. Extract X and Y arrays
    const xs = data.map(d => d.x);
    const ys = data.map(d => d.y);

    // 2. Compute stats for scaling
    const statsX = getStats(xs);
    const statsY = getStats(ys);

    // Prevent division by zero if std is 0 (constant data)
    const stdX = statsX.std === 0 ? 1 : statsX.std;
    const stdY = statsY.std === 0 ? 1 : statsY.std;

    // 3. Normalize data
    const xNorm = xs.map(x => (x - statsX.mean) / stdX);
    const yNorm = ys.map(y => (y - statsY.mean) / stdY);

    // 4. Initialize normalized parameters
    let b0_norm = 0;
    let b1_norm = 0;

    // Helper to converting normalized beta to real beta
    // Real Y = Real X * Beta1 + Beta0
    // Y_norm = X_norm * b1_norm + b0_norm
    // (Y - uY)/sY = ((X - uX)/sX) * b1_norm + b0_norm
    // Y - uY = ((X - uX) * b1_norm * sY / sX) + b0_norm * sY
    // Y = X * (b1_norm * sY / sX) - (uX * b1_norm * sY / sX) + b0_norm * sY + uY
    //
    // Real Beta1 = b1_norm * (sY / sX)
    // Real Beta0 = (b0_norm * sY) + uY - (Real Beta1 * uX)

    const denormalize = (b0_n: number, b1_n: number) => {
        const realBeta1 = b1_n * (stdY / stdX);
        const realBeta0 = (b0_n * stdY) + statsY.mean - (realBeta1 * statsX.mean);
        const realCost = computeCost(data, realBeta0, realBeta1);
        return { beta0: realBeta0, beta1: realBeta1, cost: realCost };
    };

    // Store initial state
    const startState = denormalize(b0_norm, b1_norm);
    snapshots.push({ iter: 0, ...startState });

    // 5. Training Loop
    for (let i = 1; i <= config.iterations; i++) {
        // Compute gradients on NORMALIZED data
        let dB0_norm = 0;
        let dB1_norm = 0;

        for (let j = 0; j < m; j++) {
            const pred = b0_norm + b1_norm * xNorm[j];
            const error = pred - yNorm[j];
            dB0_norm += error;
            dB1_norm += error * xNorm[j];
        }

        dB0_norm /= m;
        dB1_norm /= m;

        // Update normalized parameters
        b0_norm -= config.learningRate * dB0_norm;
        b1_norm -= config.learningRate * dB1_norm;

        // Denormalize and store snapshot
        const realState = denormalize(b0_norm, b1_norm);
        snapshots.push({ iter: i, ...realState });
    }

    return snapshots;
}
