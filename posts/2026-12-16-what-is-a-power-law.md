---
title: What is a power law and why is it fundamental for studying conflict
date: 2026-12-16
status: draft
summary: A power law describes events whose frequency falls as a fixed power of their size. Deaths in wars and attacks follow one, and that changes how conflict has to be measured.
---

**This post is in progress.** It explains a method. It contains no results from my own papers.

## What a power law is

A power law is a distribution where the frequency of an event falls as a fixed power of its size. In symbols: `p(x) ∝ x^(-α)`. Here `x` is the size of an event, for example the number of people killed in one attack, and `α` (alpha) is the exponent, one number that sets how fast large events become rare.

The useful way to read it:

- Take all events with at least `x` deaths.
- The share of them with at least `2x` deaths is `2^-(α-1)`.
- With α = 2.5 that share is about 35%.
- The share is the same whether `x` is 10 or 10,000.

That last line is why a power law is called scale-free. The same ratio holds at every size.

## How it differs from a bell curve

Human height follows a bell curve. Nobody is ten times taller than average, so the average describes a typical person.

In a power law the largest event can be thousands of times larger than the typical one. Two consequences follow from the math:

- If α is below 3, the variance is infinite. The spread never settles as data grows.
- If α is below 2, the mean is infinite too.

So for conflict data, "the average attack kills N people" is a weak summary. One new large event can move it.

## Why it is fundamental for conflict

- **Wars follow it.** Lewis Fry Richardson, a physicist, showed in 1948 that the number of wars falls as a power of their death toll [1]. Later work found the same shape for terrorist attacks and for events inside single insurgencies [2] [3].
- **Most deaths come from a few events.** The tail holds the harm. A method that describes the typical event misses most of what happened.
- **One number tracks the character of a war.** A lower α means a heavier tail, so more of the risk sits in rare, very large events. A higher α means violence is spread over many small events. If α changes over time, the war has changed.
- **It gives odds for events larger than any on record.** A fitted tail extends past the data. This is how researchers estimate the probability of a war or attack of a given size [2] [4].
- **It connects data to mechanism.** Neil Johnson and coauthors built a model in which armed groups keep merging and breaking apart. It predicts α near 2.5, close to what many insurgencies show [3].

## How to fit one correctly

A straight line on a log-log plot is not a test. Many distributions look straight there. The standard method comes from Clauset, Shalizi and Newman [5]:

1. Pick a threshold `x_min`. The power law is fitted only to events at or above it.
2. Estimate α by maximum likelihood: `α = 1 + n / Σ ln(x_i / x_min)`, where `n` is the number of events above the threshold.
3. Choose the `x_min` that makes the fitted curve closest to the data. Closeness is the Kolmogorov-Smirnov distance, the largest gap between the two cumulative curves.
4. Test the fit. Generate many synthetic datasets from the fitted model and count how often they fit worse than the real data. That share is the p-value.
5. Compare against other heavy-tailed shapes such as the lognormal.

## Limits

- The power law describes the tail only. Events below `x_min` are left out.
- The tail has few data points, so α carries a wide error bar.
- α depends on `x_min`. Two periods can be compared only on a shared threshold.
- Death counts are estimates. The UCDP Georeferenced Event Dataset, the standard source for event-level conflict data, reports a best, low and high figure for each event [6].

## Where I use it

I use this method in a working paper with Neil F. Johnson on the Israel-Palestine conflict. The results will come with the paper.

## Sources

1. L. F. Richardson, "Variation of the Frequency of Fatal Quarrels with Magnitude", Journal of the American Statistical Association 43 (1948): [doi.org](https://doi.org/10.1080/01621459.1948.10483278)
2. A. Clauset, M. Young, K. S. Gleditsch, "On the Frequency of Severe Terrorist Events", Journal of Conflict Resolution 51 (2007): [doi.org](https://doi.org/10.1177/0022002706296157)
3. J. C. Bohorquez, S. Gourley, A. R. Dixon, M. Spagat, N. F. Johnson, "Common ecology quantifies human insurgency", Nature 462 (2009): [doi.org](https://doi.org/10.1038/nature08631)
4. A. Clauset, "Trends and fluctuations in the severity of interstate wars", Science Advances 4 (2018): [doi.org](https://doi.org/10.1126/sciadv.aao3580)
5. A. Clauset, C. R. Shalizi, M. E. J. Newman, "Power-Law Distributions in Empirical Data", SIAM Review 51 (2009): [arxiv.org](https://arxiv.org/abs/0706.1062)
6. Uppsala Conflict Data Program, Georeferenced Event Dataset: [ucdp.uu.se](https://ucdp.uu.se/downloads/)
