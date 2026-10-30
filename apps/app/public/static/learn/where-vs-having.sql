-- WHERE vs HAVING — complete unchanged Chinook SQLite database

-- Filter invoice rows before grouping
SELECT CustomerId, COUNT(*) AS InvoiceCount, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice
WHERE CustomerId <= 3
GROUP BY CustomerId
ORDER BY CustomerId;

-- Filter the same customer groups with HAVING
SELECT CustomerId, COUNT(*) AS InvoiceCount, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice
GROUP BY CustomerId
HAVING CustomerId <= 3
ORDER BY CustomerId;

-- Count the population before aggregation
SELECT COUNT(*) AS AllInvoices, COUNT(DISTINCT CustomerId) AS AllCustomers,
       COUNT(CASE WHEN CustomerId <= 3 THEN 1 END) AS EligibleInvoices,
       COUNT(DISTINCT CASE WHEN CustomerId <= 3 THEN CustomerId END) AS EligibleCustomers
FROM Invoice;

-- Keep customers whose total exceeds 45
SELECT CustomerId, COUNT(*) AS InvoiceCount, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice
GROUP BY CustomerId
HAVING SUM(Total) > 45
ORDER BY CustomerId;

-- Combine WHERE and HAVING
SELECT CustomerId, COUNT(*) AS InvoiceCount, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice
WHERE InvoiceDate >= '2025-01-01' AND InvoiceDate < '2026-01-01'
GROUP BY CustomerId
HAVING SUM(Total) > 10
ORDER BY CustomerId;

-- Filter an already grouped CTE
WITH CustomerTotals AS (
  SELECT CustomerId, COUNT(*) AS InvoiceCount, SUM(Total) AS CustomerTotal
  FROM Invoice
  GROUP BY CustomerId
)
SELECT CustomerId, InvoiceCount, ROUND(CustomerTotal, 2) AS CustomerTotal
FROM CustomerTotals
WHERE CustomerTotal > 45
ORDER BY CustomerId;

-- Exercise solution: customers 1–3 with totals over 38
SELECT CustomerId, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice
WHERE CustomerId <= 3
GROUP BY CustomerId
HAVING SUM(Total) > 38
ORDER BY CustomerId;

-- Exercise solution: at least two invoices in 2025
SELECT CustomerId, COUNT(*) AS InvoiceCount
FROM Invoice
WHERE InvoiceDate >= '2025-01-01' AND InvoiceDate < '2026-01-01'
GROUP BY CustomerId
HAVING COUNT(*) >= 2
ORDER BY CustomerId;

-- Same result with a redundant aggregate
SELECT CustomerId, COUNT(*) AS InvoiceCount, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice
GROUP BY CustomerId
HAVING MAX(CustomerId) <= 3
ORDER BY CustomerId;
