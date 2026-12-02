# Homework 8 — Correlation & Linear Regression Lab

An interactive, browser-based statistics laboratory built with **JavaScript, Vite and Vitest**. The project explores Pearson correlation, ordinary least-squares regression in both directions, and the relationship between independence and covariance.

## Assignment objectives

- Explore correlation and its relationship with regression.
- Derive the least-squares coefficients **a** and **b** and calculate them for an editable paired dataset.
- Compute both regression lines and verify the relationship between their slopes and Pearson’s correlation.
- Prove that independence implies zero covariance and demonstrate why the converse is false.

## Features

1. **Dataset & correlation:** editable (X,Y) observations, sample means, sample covariance, standard deviations, Pearson’s r, and scatter plot. Includes positive, negative and nonlinear examples.
2. **Least-squares regression:** fit Y on X, derive the normal equations, show the fitted line and vertical residuals, list predicted values and residuals, and report SSE, RMSE and R².
3. **Both regression lines:** fit Y on X and X on Y; compare them graphically and numerically; verify `b(Y|X) × b(X|Y) = r²` within floating-point precision.
4. **Independence lab:** compare exact joint probabilities with products of marginals; calculate population expectations, variances, covariance and correlation; display a joint-distribution table and plot. Includes independent Bernoulli variables, a dependent-but-uncorrelated example, and a correlated example.
5. **Mathematical foundation and conclusions:** definitions, derivations, assumptions, and interpretation of the results.

## Run locally

Requires Node.js and npm.

```bash
npm ci
npm test
npm run build
npm run dev
```

Open `http://localhost:5173/` (or the address printed by Vite).

## Key mathematical results

For paired observations `(xᵢ,yᵢ)`, define:

- `Sxx = Σ(xᵢ − x̄)²`, `Syy = Σ(yᵢ − ȳ)²`
- `Sxy = Σ(xᵢ − x̄)(yᵢ − ȳ)`
- `r = Sxy / √(Sxx Syy)` when both sums of squares are positive.

**Y on X:** `b(Y|X) = Sxy/Sxx`, `a(Y|X) = ȳ − b(Y|X)x̄`.

**X on Y:** `b(X|Y) = Sxy/Syy`, `a(X|Y) = x̄ − b(X|Y)ȳ`.

Consequently, when `Sxx > 0` and `Syy > 0`:

`b(Y|X) × b(X|Y) = Sxy²/(Sxx Syy) = r²`.

**Important sign detail:** `√(b(Y|X) × b(X|Y)) = |r|`, not necessarily `r`. Recover the signed coefficient using `r = sign(b(Y|X)) × √(b(Y|X) × b(X|Y))`.

For random variables with finite second moments, independence gives `E[XY] = E[X]E[Y]`, hence `Cov(X,Y) = 0`. However, zero covariance does **not** imply independence. If `X` is uniform on `{−1,0,1}` and `Y = X²`, then `Cov(X,Y) = 0` even though `Y` is completely determined by `X`.

**Important distinctions:** the first three sections calculate *sample* statistics; the independence lab uses exact *population* probabilities. Constant variables may make Pearson’s r or a regression slope undefined. Neither correlation nor regression establishes causality.

## Tests

The Vitest suite checks the statistical calculations, least-squares regression, the dual-regression identity, and exact discrete joint-distribution properties. Run `npm test` before submitting changes.

## GitHub Pages deployment

The repository includes `.github/workflows/deploy.yml`, which installs dependencies, runs tests, builds the site and publishes `dist/` on pushes to `main` or by manual workflow dispatch.

1. Create a GitHub repository named **`Project-correlation-regression-lab`**.
2. Push this project to its `main` branch.
3. In the repository, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Open **Actions** and wait for the **Deploy to GitHub Pages** workflow to finish.
5. The expected site URL is `https://ciranna.github.io/Project-correlation-regression-lab/` once the repository and deployment exist.

The `vite.config.js` file uses `/` for local development and sets the repository subpath during GitHub Actions builds through `GITHUB_PAGES=true`. If the repository is renamed, update the subpath, the workflow URL and this README.

## Project structure

```text
src/main.js                    Interactive interface and SVG visualizations
src/style.css                  Responsive styling
src/math/statistics.js         Sample statistics and dataset validation
src/math/regression.js         Least-squares regression
src/math/dualRegression.js     Both regression lines and identity
src/math/independence.js       Discrete joint-distribution analysis
tests/                        Vitest unit tests
vite.config.js                 Local/GitHub Pages base-path configuration
.github/workflows/deploy.yml   Automated tests, build and deployment
```

## Final findings

Pearson correlation describes linear association but not causation or all forms of dependence. Ordinary least-squares regression is directional: fitting Y on X and X on Y solves two different optimization problems. Their slopes determine the squared correlation, with a sign correction needed to reconstruct r. Independence guarantees zero covariance under the usual moment assumptions, while nonlinear dependence can exist even when covariance and correlation are zero.
