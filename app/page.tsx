"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { BigTitle } from "@/components/BigTitle";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProgressBar } from "@/components/ProgressBar";
import { SectionCard } from "@/components/SectionCard";
import { FormulaCard } from "@/components/FormulaCard";
import { InfoCard } from "@/components/InfoCard";
import { GraphPlaceholder } from "@/components/GraphPlaceholder";
import { SliderControl } from "@/components/SliderControl";
import { ChevronLeft } from "lucide-react";

// Data for the interactive visualization
const DATA_POINTS = [
  { x: 1, y: 32 },
  { x: 2, y: 45 },
  { x: 3, y: 50 },
  { x: 4, y: 55 },
  { x: 5, y: 72 },
  { x: 6, y: 75 },
  { x: 7, y: 80 },
  { x: 8, y: 88 },
  { x: 9, y: 92 },
  { x: 10, y: 96 }
];

export default function LinearRegressionPage() {
  // State for interactive sliders
  const [beta0, setBeta0] = useState(20); // Intercept
  const [beta1, setBeta1] = useState(3.5); // Slope

  // Calculate MSE in real-time
  const calculateMSE = () => {
    let sumSquaredError = 0;
    DATA_POINTS.forEach(point => {
      const predictedY = beta0 + beta1 * point.x;
      const error = point.y - predictedY;
      sumSquaredError += error * error;
    });
    return (sumSquaredError / DATA_POINTS.length).toFixed(2);
  };

  const currentMSE = calculateMSE();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-pink-500/30">
      <Navbar />

      <main className="container py-8 md:py-12 space-y-12">

        {/* 1️⃣ HEADER SECTION */}
        <section className="max-w-4xl mx-auto space-y-6">
          <Breadcrumbs />

          <div className="space-y-2">
            <BigTitle
              title="Introduction to"
              highlight="Linear Regression"
            />
            <p className="text-xl text-muted-foreground">
              Understanding the foundation of predictive machine learning.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="w-full md:w-2/3">
              <ProgressBar current={2} total={5} />
            </div>
            <button className="flex items-center gap-2 text-sm font-medium hover:text-pink-400 transition-colors">
              <ChevronLeft size={16} /> Previous Lesson
            </button>
          </div>
        </section>

        {/* 2️⃣ SECTION 1 — What Is Linear Regression? */}
        <SectionCard sectionNumber="1" title="What Is Linear Regression?">
          <p>
            Linear Regression is one of the most fundamental algorithms in Machine Learning.
            At its core, it is a method to find the relationship between two variables:
            one <strong>independent variable</strong> (input) and one <strong>dependent variable</strong> (output).
          </p>
          <p>
            Imagine trying to predict a student's exam score based on how many hours they studied.
            Intuitively, the more they study, the higher the score. Linear regression gives us
            a mathematical way to quantify this relationship.
          </p>

          <InfoCard title="Definition" type="definition">
            Linear Regression attempts to model the relationship between two variables by fitting a linear equation
            to observed data. One variable is considered to be an explanatory variable, and the other is considered
            to be a dependent variable.
          </InfoCard>
        </SectionCard>

        {/* 3️⃣ SECTION 2 — Mathematical Formulation */}
        <SectionCard sectionNumber="2" title="Mathematical Formulation">
          <p>
            The relationship is modeled using a straight line equation. You might remember \( y = mx + c \) from algebra.
            In Machine Learning, we use slightly different notation:
          </p>

          <FormulaCard>
            Y = β₀ + β₁X + ε
          </FormulaCard>

          <div className="space-y-2 bg-card/30 p-6 rounded-xl border border-white/5">
            <h4 className="font-semibold text-purple-200 mb-4">Where:</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-pink-500/20 text-pink-400 flex items-center justify-center font-serif text-lg">Y</span>
                <span>Dependent variable (Target)</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-blue-500/20 text-blue-400 flex items-center justify-center font-serif text-lg">X</span>
                <span>Independent variable (Input/Feature)</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-purple-500/20 text-purple-400 flex items-center justify-center font-serif text-lg">β₀</span>
                <span>Intercept (Bias)</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-purple-500/20 text-purple-400 flex items-center justify-center font-serif text-lg">β₁</span>
                <span>Slope (Weight)</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-8 h-8 rounded bg-gray-500/20 text-gray-400 flex items-center justify-center font-serif text-lg">ε</span>
                <span>Error term (Noise)</span>
              </li>
            </ul>
          </div>

          <InfoCard title="Goal" type="default">
            Our goal in linear regression is to find the best values for <strong>β₀</strong> and <strong>β₁</strong> that minimize the error between our predicted values and the actual values.
          </InfoCard>
        </SectionCard>

        {/* 4️⃣ SECTION 3 — Relationship Graph */}
        <SectionCard sectionNumber="3" title="Relationship Graph">
          <div className="mb-6">
            <p className="mb-4">
              Visualizing the data is often the first step. Below is a scatter plot showing the relationship
              between study hours and exam scores. You can see a clear trend: as hours increase, scores tend to increase.
            </p>
          </div>

          <GraphPlaceholder
            title="Relationship Between Study Hours and Exam Scores"
            showRegressionLine={true}
            dataPoints={DATA_POINTS}
            // Static line for intro section
            slope={7.0}
            intercept={25}
          />

          <p className="mt-6 text-sm text-center text-muted-foreground italic">
            The pink line represents our linear model that "fits" the blue data points best.
          </p>
        </SectionCard>

        {/* 5️⃣ SECTION 4 — Cost Function (MSE) */}
        <SectionCard sectionNumber="4" title="Cost Function (MSE)">
          <p>
            How do we know which line is the "best"? We need a metric to measure the error.
            The most common metric for regression is the <strong>Mean Squared Error (MSE)</strong>.
          </p>

          <FormulaCard>
            MSE = <span className="text-2xl inline-block mx-2">1/n</span> <span className="text-4xl inline-block align-middle">Σ</span> (yᵢ - ŷᵢ)²
          </FormulaCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <span className="font-bold text-pink-400">yᵢ</span> : Actual value
            </div>
            <div className="p-4 rounded-lg bg-white/5 border border-white/5">
              <span className="font-bold text-pink-400">ŷᵢ</span> : Predicted value
            </div>
          </div>

          <p>Substituting our linear equation into the definition:</p>

          <FormulaCard className="!text-xl md:!text-2xl">
            J(β₀, β₁) = <span className="text-xl inline-block mx-1">1/2n</span> <span className="text-3xl inline-block align-middle">Σ</span> (yᵢ - (β₀ + β₁xᵢ))²
          </FormulaCard>
        </SectionCard>

        {/* 6️⃣ SECTION 5 — OLS (Ordinary Least Squares) */}
        <SectionCard sectionNumber="5" title="Ordinary Least Squares (OLS)">
          <p>
            One way to find the optimal β parameters is using a closed-form solution called OLS.
            Assuming a simple linear regression (one feature), we can derive exact formulas:
          </p>

          <FormulaCard>
            β₁ = <span className="relative inline-flex flex-col items-center justify-center align-middle mx-2 text-xl">
              <span className="border-b border-white/20 pb-1 mb-1">Σ(xᵢ - x̄)(yᵢ - ȳ)</span>
              <span>Σ(xᵢ - x̄)²</span>
            </span>
          </FormulaCard>

          <FormulaCard>
            β₀ = ȳ - β₁x̄
          </FormulaCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <InfoCard title="Pros" type="pro">
              <ul className="list-disc pl-4 space-y-1">
                <li>Fast and exact for small datasets.</li>
                <li>No hyperparameters to tune.</li>
              </ul>
            </InfoCard>
            <InfoCard title="Cons" type="con">
              <ul className="list-disc pl-4 space-y-1">
                <li>Computationally expensive for very large datasets (matrix inversion).</li>
                <li>Sensitive to outliers.</li>
              </ul>
            </InfoCard>
          </div>
        </SectionCard>

        {/* 7️⃣ SECTION 6 — Gradient Descent */}
        <SectionCard sectionNumber="6" title="Gradient Descent">
          <p>
            For larger datasets, we use an iterative optimization algorithm called <strong>Gradient Descent</strong>.
            It updates the weights step-by-step to minimize the cost function.
          </p>

          <FormulaCard>
            β := β - α <span className="text-2xl align-middle">∂J</span>/<span className="text-2xl align-middle">∂β</span>
          </FormulaCard>

          <div className="space-y-4">
            <p>The update rules for our specific parameters:</p>
            <FormulaCard className="!my-4 !py-6 !text-lg">
              New β₀ = Old β₀ - α (1/n) Σ (Predicted - Actual)
            </FormulaCard>
            <FormulaCard className="!my-4 !py-6 !text-lg">
              New β₁ = Old β₁ - α (1/n) Σ ((Predicted - Actual) * xᵢ)
            </FormulaCard>
          </div>

          <div className="bg-card/30 p-4 rounded-xl mt-6">
            <p><strong>Where α (alpha)</strong> is the learning rate, controlling how big of a step we take downhill.</p>
          </div>
        </SectionCard>

        {/* 8️⃣ SECTION 7 — Visual Representation (Sliders) */}
        <SectionCard sectionNumber="7" title="Visual Representation">
          <p className="mb-8">
            Let's explore how changing the intercept and slope affects our regression line.
            Adjust the sliders below to manually fit the line to the data.
            Watch how the MSE (Error) changes!
          </p>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="w-full lg:w-2/3">
              <div className="mb-4 text-center p-2 rounded-lg bg-black/20 border border-white/5 font-mono text-lg text-pink-400">
                y = <span className="text-white">{beta0}</span> + <span className="text-white">{beta1}</span>x
              </div>
              <GraphPlaceholder
                showRegressionLine={true}
                title="Interactive fit"
                dataPoints={DATA_POINTS}
                slope={beta1}
                intercept={beta0}
              />
            </div>

            <div className="w-full lg:w-1/3 space-y-8 bg-white/5 p-6 rounded-2xl border border-white/5">
              <div className="space-y-6">
                <SliderControl
                  label="Intercept (β₀)"
                  min={0}
                  max={100}
                  value={beta0}
                  onChange={setBeta0}
                />
                <SliderControl
                  label="Slope (β₁)"
                  min={0}
                  max={10}
                  step={0.1}
                  value={beta1}
                  onChange={setBeta1}
                />
              </div>

              <div className="h-px bg-white/10" />

              <div className="flex items-center justify-between">
                <span className="text-muted-foreground uppercase tracking-wider text-sm font-semibold">Current MSE</span>
                <span className="text-2xl font-mono text-red-400 font-bold">{currentMSE}</span>
              </div>

              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm text-blue-300">
                💡 Try to get the MSE as low as possible!
              </div>
            </div>
          </div>
        </SectionCard>

        {/* 9️⃣ COMING UP NEXT */}
        <section className="mt-12 p-8 rounded-3xl bg-[#1E0F2F] text-white overflow-hidden relative border border-white/10">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-pink-500 font-semibold tracking-wider text-sm uppercase">Coming Up Next:</span>
              <h2 className="text-3xl font-bold">Build a Linear Regression Model</h2>
              <p className="text-gray-300 max-w-lg">
                Now that the theory is clear, build an interactive model.
              </p>
            </div>
            <Link href="/build" className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-red-400 font-semibold text-white shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-105 transition-all flex items-center gap-2">
              Continue <span>→</span>
            </Link>
          </div>

          {/* Background decorative blob */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        </section>

      </main>
    </div>
  );
}
