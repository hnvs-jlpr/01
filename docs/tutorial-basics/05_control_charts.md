---
sidebar_position: 2.5
---



# Control Charts

## 1. Subgroup Metrics & Definitions

For a process monitored across $k$ subgroups, where each subgroup contains $n$ observations:

* **Subgroup Sample Size:** $n$
* **Subgroup Count:** $k$

## 2. X-bar Chart

Monitors the central tendency of the process over time. The plotted statistic is the subgroup mean $\bar{X}$.

### Subgroup Mean

$$
\bar{X}_j = \frac{\sum_{i=1}^{n} X_{ij}}{n}
$$

### Grand Mean (Center Line)

$$
\bar{\bar{X}} = \frac{\sum_{j=1}^{k} \bar{X}_j}{k}
$$

### Control Limits Using Range

Based on $\bar{R}$, the average subgroup range:

$$
UCL_{\bar{X}} = \bar{\bar{X}} + A_2 \bar{R}
$$

$$
CL_{\bar{X}} = \bar{\bar{X}}
$$

$$
LCL_{\bar{X}} = \bar{\bar{X}} - A_2 \bar{R}
$$

### Control Limits Using Standard Deviation

Based on $\bar{S}$, the average subgroup standard deviation:

$$
UCL_{\bar{X}} = \bar{\bar{X}} + A_3 \bar{S}
$$

$$
CL_{\bar{X}} = \bar{\bar{X}}
$$

$$
LCL_{\bar{X}} = \bar{\bar{X}} - A_3 \bar{S}
$$

## 3. Range (R) Chart

Monitors within-subgroup variation for small sample sizes (typically $n \le 8$ or $10$).

### Subgroup Range

$$
R_j = X_{\max, j} - X_{\min, j}
$$

### Average Range (Center Line)

$$
\bar{R} = \frac{\sum_{j=1}^{k} R_j}{k}
$$

### Control Limits

$$
UCL_R = D_4 \bar{R}
$$

$$
CL_R = \bar{R}
$$

$$
LCL_R = D_3 \bar{R}
$$

## 4. Standard Deviation (S) Chart

Monitors process variation for moderate-to-large sample sizes ($n > 8$ or $10$) or variable subgroup sizes.

### Subgroup Standard Deviation

$$
S_j = \sqrt{\frac{\sum_{i=1}^{n} (X_{ij} - \bar{X}_j)^2}{n - 1}}
$$

### Average Standard Deviation (Center Line)

$$
\bar{S} = \frac{\sum_{j=1}^{k} S_j}{k}
$$

### Control Limits

$$
UCL_S = B_4 \bar{S}
$$

$$
CL_S = \bar{S}
$$

$$
LCL_S = B_3 \bar{S}
$$

<iframe src="/01/page05/chart.html" width="100%" height="400" style="border:none;"></iframe>

<a href="/01/page05/chart.html" target="_blank">Open chart directly</a>


## 5. Within-Subgroup Sigma Estimates

To estimate the short-term process standard deviation ($\hat{\sigma}$) for capability analysis:

**From Range:**

$$
\hat{\sigma}_R = \frac{\bar{R}}{d_2}
$$

**From Standard Deviation:**

$$
\hat{\sigma}_S = \frac{\bar{S}}{c_4}
$$

> **Note**
>
> The constants $A_2, A_3, D_3, D_4, B_3, B_4, d_2,$ and $c_4$ are unbiasing control chart factors that depend only on the subgroup sample size $n$.

## 6. Process Parameters & Summary

| Metric / Parameter             | Symbol / Formula   | Value   |
|--------------------------------|--------------------|---------|
| Subgroup Size                  | $n$            | 7       |
| Subgroup Count                 | $k$            | 20      |
| Grand Mean                     | $\bar{\bar{X}}$ | 19.9983 |
| Upper Specification Limit      | $USL$          | 20.3000 |
| Lower Specification Limit      | $LSL$          | 19.7000 |
| Est. Within Standard Deviation | $\hat{\sigma}_R = \bar{R}/d_2$ | 0.1315  |
| Est. Within Standard Deviation | $\hat{\sigma}_S = \bar{S}/c_4$ | 0.1345  |
| Overall Standard Deviation     | $\hat{\sigma}_{overall} = s$ | 0.1324  |

## 7. Capability & Performance Indices

| Category            | Index | Value | Interpretation                   |
|---------------------|-------|-------|----------------------------------|
| Short-Term (Within) | Cp    | 0.760 | Process spread vs spec range     |
|                     | Cpu   | 0.765 | Upper capability relative to USL |
|                     | Cpl   | 0.756 | Lower capability relative to LSL |
|                     | Cpk   | 0.756 | Actual capability min(Cpu, Cpl)  |
| Long-Term (Overall) | Pp    | 0.755 | Overall performance potential    |
|                     | Ppk   | 0.751 | Actual overall performance       |