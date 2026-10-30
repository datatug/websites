-- Open the complete chinook.sqlite database in SQLite 3.25.0 or later.
-- Each SELECT is independent. Synthetic VALUES CTEs are self-contained.

-- Customer source rows
-- Chinook
SELECT CustomerId, FirstName, LastName, Country
FROM Customer ORDER BY CustomerId;

-- Invoice source rows
-- Chinook
SELECT InvoiceId, CustomerId, InvoiceDate, Total
FROM Invoice WHERE CustomerId = 1
ORDER BY InvoiceDate, InvoiceId;

-- INNER JOIN: every matching invoice
-- Chinook
SELECT c.CustomerId, c.FirstName, i.InvoiceId
FROM Customer AS c
INNER JOIN Invoice AS i ON i.CustomerId = c.CustomerId
ORDER BY c.CustomerId, i.InvoiceId;

-- LEFT JOIN: preserve unmatched customers
-- Chinook
SELECT c.CustomerId, c.FirstName, i.InvoiceId, i.Total
FROM Customer AS c
LEFT JOIN Invoice AS i
 ON i.CustomerId = c.CustomerId AND i.Total > 20
ORDER BY c.CustomerId, i.InvoiceId;

-- EXISTS: test for a match
-- Chinook
SELECT c.CustomerId, c.FirstName
FROM Customer AS c
WHERE EXISTS (
 SELECT 1 FROM Invoice AS i
 WHERE i.CustomerId = c.CustomerId
)
ORDER BY c.CustomerId;

-- IN: membership
-- Chinook
SELECT CustomerId, FirstName
FROM Customer
WHERE CustomerId IN (SELECT CustomerId FROM Invoice)
ORDER BY CustomerId;

-- Scalar subquery
-- Chinook
SELECT c.CustomerId, c.FirstName,
 COALESCE((SELECT ROUND(SUM(i.Total), 2)
 FROM Invoice AS i WHERE i.CustomerId = c.CustomerId), 0) AS Spending
FROM Customer AS c
ORDER BY c.CustomerId;

-- Subquery in FROM
-- Chinook
SELECT c.CustomerId, c.FirstName, COALESCE(s.Spending, 0) AS Spending
FROM Customer AS c
LEFT JOIN (
 SELECT CustomerId, ROUND(SUM(Total), 2) AS Spending
 FROM Invoice GROUP BY CustomerId
) AS s ON s.CustomerId = c.CustomerId
ORDER BY c.CustomerId;

-- NOT EXISTS
-- Chinook
SELECT c.CustomerId, c.FirstName
FROM Customer AS c
WHERE NOT EXISTS (
 SELECT 1 FROM Invoice AS i WHERE i.CustomerId = c.CustomerId
)
ORDER BY c.CustomerId;

-- Missing correlation: a hidden mistake
-- Chinook
SELECT c.CustomerId, c.FirstName
FROM Customer AS c
WHERE EXISTS (SELECT 1 FROM Invoice AS i)
ORDER BY c.CustomerId;

-- Missing join condition
-- Chinook
SELECT COUNT(*) AS Combinations
FROM Customer AS c CROSS JOIN Invoice AS i;

-- Beginner solution
-- Chinook
SELECT c.CustomerId, c.FirstName
FROM Customer AS c
WHERE EXISTS (
 SELECT 1 FROM Invoice AS i
 WHERE i.CustomerId = c.CustomerId AND i.Total > 20
)
ORDER BY c.CustomerId;

-- Intermediate solution
-- Chinook
SELECT c.CustomerId, COUNT(i.InvoiceId) AS InvoiceCount
FROM Customer AS c
LEFT JOIN Invoice AS i ON i.CustomerId = c.CustomerId AND i.Total > 20
GROUP BY c.CustomerId
ORDER BY c.CustomerId;

-- Advanced solution
-- Chinook
WITH spending AS (
 SELECT CustomerId, SUM(Total) AS Amount
 FROM Invoice GROUP BY CustomerId
)
SELECT CustomerId, ROUND(Amount, 2) AS Spending
FROM spending
WHERE Amount > (SELECT AVG(Amount) FROM spending)
ORDER BY CustomerId;

-- JOIN with DISTINCT
-- Chinook
SELECT DISTINCT c.CustomerId, c.FirstName
FROM Customer AS c
JOIN Invoice AS i ON i.CustomerId = c.CustomerId
ORDER BY c.CustomerId;

-- NOT IN with NULL
-- Synthetic VALUES
WITH candidates(value) AS (VALUES (1), (NULL))
SELECT 2 AS Candidate
WHERE 2 NOT IN (SELECT value FROM candidates);

-- NOT EXISTS with NULL
-- Synthetic VALUES
WITH candidates(value) AS (VALUES (1), (NULL))
SELECT 2 AS Candidate
WHERE NOT EXISTS (SELECT 1 FROM candidates WHERE value = 2);
