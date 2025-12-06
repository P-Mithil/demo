
export interface DataPoint {
    x: number;
    y: number;
}

export interface DatasetDef {
    id: string;
    name: string;
    description: string;
    xLabel: string;
    yLabel: string;
    data: DataPoint[];
}

export const salesRevenue: DatasetDef = {
    id: 'sales-revenue',
    name: 'Sales Revenue',
    description: 'Analyze how marketing budget impacts annual revenue. A classic example of positive correlation.',
    xLabel: 'Marketing Budget (k$)',
    yLabel: 'Revenue (k$)',
    data: [
        { x: 25, y: 120 },
        { x: 30, y: 140 },
        { x: 35, y: 160 },
        { x: 40, y: 180 },
        { x: 45, y: 195 },
        { x: 50, y: 205 },
        { x: 55, y: 225 },
        { x: 60, y: 250 }
    ]
};

export const salaryExperience: DatasetDef = {
    id: 'salary-experience',
    name: 'Salary vs Experience',
    description: 'See the relationship between years of experience and annual salary in the tech industry.',
    xLabel: 'Experience (Years)',
    yLabel: 'Salary ($)',
    data: [
        { x: 1, y: 40000 },
        { x: 2, y: 45000 },
        { x: 3, y: 48000 },
        { x: 4, y: 50000 },
        { x: 5, y: 62000 },
        { x: 6, y: 70000 },
        { x: 7, y: 80000 }
    ]
};

export const housingPrices: DatasetDef = {
    id: 'housing-prices',
    name: 'Housing Prices',
    description: 'Explore how property size (area) influences house prices in a suburban neighborhood.',
    xLabel: 'Area (sq m)',
    yLabel: 'Price (k$)',
    data: [
        { x: 30, y: 150 },
        { x: 35, y: 160 },
        { x: 40, y: 200 },
        { x: 50, y: 210 },
        { x: 60, y: 250 },
        { x: 70, y: 300 }
    ]
};

export const DATASETS = [salesRevenue, salaryExperience, housingPrices];
