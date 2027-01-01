---
title: Reporting and Analysis
slug: reporting
order: 1
description: I turn data from different sources into clear reports with Power BI, SQL Server and SSAS Tabular. Explore my interactive AdventureWorks sales report.
---

## From scattered data to clear reports

I bring data from different sources together, clean it up and turn it into reports that teams can use when making decisions. I’ve worked on every step, from pulling the data at its source to building the Power BI dashboard.

At MLP Care I worked with data from more than 40 hospitals and prepared reports for over 15 business units, including operations, finance, quality and guest experience. At Koç University I moved manually prepared reports to Power BI.

**Tools I use:** Power BI, SQL Server, SSIS, SSAS Tabular and SSRS

### AdventureWorks Sales Performance

I built a tabular model on a SQL Server data warehouse and prepared this executive summary with 15 DAX measures. The data is Microsoft’s sample data.

<Tip>THIS REPORT IS INTERACTIVE. USE THE FILTERS AND CHARTS TO EXPLORE IT HOWEVER YOU LIKE.</Tip>

<PowerBI title="AdventureWorks Power BI report" src="https://app.powerbi.com/view?r=eyJrIjoiZTZjOWI1OGEtYmU1MS00NjgxLWE4ODctZmJkMDE5YjM2NDAyIiwidCI6IjA0OGY2Yjk5LTMzOTMtNDdjZi04MjU3LWVmMGU0YWFlZjAwNyJ9" />

<Note>I built this report with a live connection to an SSAS Tabular model. Here it runs in Import mode, because Power BI doesn’t allow reports with a live connection to be shared publicly.</Note>

<Button href="https://app.powerbi.com/view?r=eyJrIjoiZTZjOWI1OGEtYmU1MS00NjgxLWE4ODctZmJkMDE5YjM2NDAyIiwidCI6IjA0OGY2Yjk5LTMzOTMtNDdjZi04MjU3LWVmMGU0YWFlZjAwNyJ9">Open full screen</Button>

### Analysis and takeaways

- Sales fell by 17% in 2012, then almost tripled in 2013.
- Bikes bring in 94% of 2013 revenue. Depending this much on one category is a risk.
- Accessories are only 4% of revenue, but their 63% margin is well above the 41% average. In 2013, 8 out of 10 customers bought one.
- Two countries, the US and Australia, make up 60% of 2013 sales.
- In 2013 February was the weakest month and December the strongest, with more than twice January’s sales.

### Examples

![Tabular model diagram](/raporlama-model.png "The tabular model diagram: the sales table and its dimension tables")
![DAX measures in Visual Studio](/raporlama-olculer.png "The sales table in Visual Studio, with the DAX measures below it")
