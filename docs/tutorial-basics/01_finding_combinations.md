# Finding Combinations according to the Target Parameters

Finding the correct combination of elements **A** to **E** based on dataset parameters to achieve the target values for **bl** and **con**.

**Dataset Parameter Ranges**

| Variable | Lower Bound | Upper Bound |
|:--------:|:-----------:|:-----------:|
| A        | 0.48        | 0.50        |
| B        | 0.80        | 0.90        |
| C        | 0.52        | 0.88        |
| D        | 0.17        | 0.25        |
| E        | 0.66        | 0.70        |
| con      | 0.40        | 0.47        |
| bl       | 1700        | 1900        |


* Total data points: **100**

<br>

**Results for Target con = 0.42**

| Index | A     | B     | C     | D     | E     | con   | bl       |
|------:|------:|------:|------:|------:|------:|------:|---------:|
| 4     | 0.498 | 0.853 | 0.831 | 0.232 | 0.664 | 0.420 | 1897.424 |
| 20    | 0.483 | 0.858 | 0.856 | 0.239 | 0.661 | 0.420 | 1801.756 |
| 82    | 0.480 | 0.834 | 0.874 | 0.189 | 0.676 | 0.420 | 1853.226 |
| 17    | 0.493 | 0.807 | 0.551 | 0.195 | 0.697 | 0.419 | 1836.998 |

**Results for Target con = 0.42 & bl = 1800**

| Index | A     | B     | C     | D     | E     | con   | bl       |
|------:|------:|------:|------:|------:|------:|------:|---------:|
| 20    | 0.483 | 0.858 | 0.856 | 0.239 | 0.661 | 0.420 | 1801.756 |
| 5     | 0.480 | 0.888 | 0.697 | 0.238 | 0.698 | 0.422 | 1805.473 |
| 47    | 0.500 | 0.849 | 0.732 | 0.219 | 0.684 | 0.422 | 1818.565 |
| 55    | 0.483 | 0.885 | 0.848 | 0.236 | 0.664 | 0.413 | 1809.247 |

<br>

<a href="/01/page01/plot1_1d.html" target="_blank">Open plot in a new tab</a>

<iframe src="/01/page01/plot1_1d.html" width="100%" height="450" style="border:none;"></iframe>