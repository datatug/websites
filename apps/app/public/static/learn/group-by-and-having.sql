-- SQL GROUP BY and HAVING: Aggregation Made Simple
-- Full unchanged Chinook SQLite database

-- One summary for all invoices
SELECT COUNT(*) AS InvoiceCount, ROUND(SUM(Total), 2) AS Revenue,
       ROUND(AVG(Total), 2) AS AverageInvoice
FROM Invoice;

-- GROUP BY output
SELECT CustomerId, ROUND(SUM(Total), 2) AS CustomerTotal
FROM Invoice GROUP BY CustomerId ORDER BY CustomerId;

-- One summary per billing country
SELECT BillingCountry, COUNT(*) AS InvoiceCount,
       ROUND(SUM(Total), 2) AS Revenue, ROUND(AVG(Total), 2) AS AverageInvoice
FROM Invoice
GROUP BY BillingCountry
ORDER BY BillingCountry;

-- One summary per country and city
SELECT BillingCountry, BillingCity, COUNT(*) AS InvoiceCount,
       ROUND(SUM(Total), 2) AS Revenue
FROM Invoice
GROUP BY BillingCountry, BillingCity
ORDER BY BillingCountry, BillingCity;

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

-- Count rows versus known values
SELECT COUNT(*) AS CustomerCount, COUNT(Company) AS KnownCompanies,
       COUNT(*) - COUNT(Company) AS MissingCompanies
FROM Customer;

-- Intermediate solution
SELECT c.CustomerId, COUNT(i.InvoiceId) AS InvoiceCount
FROM Customer AS c
LEFT JOIN Invoice AS i ON i.CustomerId = c.CustomerId AND i.Total > 20
GROUP BY c.CustomerId
ORDER BY c.CustomerId;

-- Exercise solution: countries with at least 20 invoices
SELECT BillingCountry, COUNT(*) AS InvoiceCount, ROUND(SUM(Total), 2) AS Revenue
FROM Invoice
GROUP BY BillingCountry
HAVING COUNT(*) >= 20
ORDER BY BillingCountry;

-- Exercise solution: city groups in 2025
SELECT BillingCountry, BillingCity, ROUND(SUM(Total), 2) AS Revenue
FROM Invoice
WHERE InvoiceDate >= '2025-01-01' AND InvoiceDate < '2026-01-01'
GROUP BY BillingCountry, BillingCity
HAVING SUM(Total) > 15
ORDER BY BillingCountry, BillingCity;
