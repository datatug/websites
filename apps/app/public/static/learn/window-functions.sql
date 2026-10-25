-- Open the complete chinook.sqlite database in SQLite 3.25.0 or later.
-- Each SELECT is independent. Synthetic VALUES CTEs are self-contained.

-- Invoice source rows
-- Chinook
SELECT InvoiceId, CustomerId, InvoiceDate, Total
FROM Invoice WHERE CustomerId = 1
ORDER BY InvoiceDate, InvoiceId;

-- OVER() without a partition
-- Chinook
SELECT InvoiceId, Total,
 ROUND(100.0 * Total / SUM(Total) OVER (), 2) AS PercentOfRevenue
FROM Invoice ORDER BY InvoiceId;

-- Window output
-- Chinook
SELECT InvoiceId, CustomerId, Total,
 ROUND(SUM(Total) OVER (PARTITION BY CustomerId), 2) AS CustomerTotal
FROM Invoice
ORDER BY CustomerId, InvoiceDate, InvoiceId;

-- Running revenue
-- Chinook
SELECT InvoiceId, InvoiceDate, Total,
 ROUND(SUM(Total) OVER (
 ORDER BY InvoiceDate, InvoiceId
 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
 ), 2) AS RunningTotal
FROM Invoice WHERE CustomerId = 1
ORDER BY InvoiceDate, InvoiceId;

-- Three-invoice moving average
-- Chinook
SELECT InvoiceId, InvoiceDate, Total,
 ROUND(AVG(Total) OVER (
 ORDER BY InvoiceDate, InvoiceId
 ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
 ), 2) AS MovingAverage
FROM Invoice WHERE CustomerId = 1
ORDER BY InvoiceDate, InvoiceId;

-- LAG and LEAD
-- Chinook
SELECT InvoiceId, Total,
 LAG(Total) OVER (ORDER BY InvoiceDate, InvoiceId) AS PreviousTotal,
 LEAD(Total) OVER (ORDER BY InvoiceDate, InvoiceId) AS NextTotal,
 ROUND(Total - LAG(Total) OVER (
 ORDER BY InvoiceDate, InvoiceId), 2) AS ChangeFromPrevious
FROM Invoice WHERE CustomerId = 1
ORDER BY InvoiceDate, InvoiceId;

-- ROWS versus RANGE
-- Synthetic VALUES
WITH sales(SaleId, Team, Amount) AS (
 VALUES (1, 'A', 10), (2, 'A', 10), (3, 'A', 20),
 (4, 'B', 5), (5, 'B', 15), (6, 'A', 5)
)
SELECT SaleId, Team, Amount,
 SUM(Amount) OVER (PARTITION BY Team ORDER BY Amount) AS DefaultRange,
 SUM(Amount) OVER (PARTITION BY Team ORDER BY Amount
 RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ExplicitRange,
 SUM(Amount) OVER (PARTITION BY Team ORDER BY Amount, SaleId
 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS ExplicitRows
FROM sales ORDER BY Team, Amount, SaleId;

-- Top three per customer
-- Chinook
WITH numbered AS (
 SELECT InvoiceId, CustomerId, Total,
 ROW_NUMBER() OVER (
 PARTITION BY CustomerId ORDER BY Total DESC, InvoiceId
 ) AS Position FROM Invoice
)
SELECT InvoiceId, CustomerId, Total, Position
FROM numbered WHERE Position <= 3
ORDER BY CustomerId, Position;

-- Beginner solution
-- Chinook
SELECT InvoiceId, CustomerId,
 COUNT(*) OVER (PARTITION BY CustomerId) AS InvoiceCount
FROM Invoice ORDER BY CustomerId, InvoiceId;

-- Intermediate solution
-- Chinook
SELECT InvoiceId, CustomerId, Total,
 ROUND(SUM(Total) OVER (
 PARTITION BY CustomerId ORDER BY InvoiceDate, InvoiceId
 ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
 ), 2) AS RunningTotal
FROM Invoice ORDER BY CustomerId, InvoiceDate, InvoiceId;

-- Advanced solution
-- Chinook
WITH ranked AS (
 SELECT InvoiceId, CustomerId, Total,
 DENSE_RANK() OVER (
 PARTITION BY CustomerId ORDER BY Total DESC
 ) AS AmountRank FROM Invoice
)
SELECT InvoiceId, CustomerId, Total, AmountRank
FROM ranked WHERE AmountRank <= 2
ORDER BY CustomerId, AmountRank, InvoiceId;

-- All invoice source rows
-- Chinook
SELECT InvoiceId, CustomerId, InvoiceDate, Total
FROM Invoice
ORDER BY CustomerId, InvoiceDate, InvoiceId;

-- GROUP BY output
-- Chinook
SELECT CustomerId, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice GROUP BY CustomerId ORDER BY CustomerId;

-- Ranking with ties
-- Synthetic VALUES
WITH sales(SaleId, Team, Amount) AS (
 VALUES (1, 'A', 10), (2, 'A', 10), (3, 'A', 20),
 (4, 'B', 5), (5, 'B', 15), (6, 'A', 5)
)
SELECT SaleId, Team, Amount,
 ROW_NUMBER() OVER (PARTITION BY Team ORDER BY Amount DESC, SaleId) AS RowNumber,
 RANK() OVER (PARTITION BY Team ORDER BY Amount DESC) AS RankWithGaps,
 DENSE_RANK() OVER (PARTITION BY Team ORDER BY Amount DESC) AS DenseRank
FROM sales ORDER BY Team, Amount DESC, SaleId;
