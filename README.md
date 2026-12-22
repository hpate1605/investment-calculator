# Final Quest: Investment Calculator

**Duo project by Henil Patel and Harshil Thumar**

A React app that takes investment inputs (initial investment, annual investment,
expected return, duration) and shows the year-by-year growth in a results table.

## Work split (50 / 50)

**Henil Patel: display side**
- Starter project setup and README
- `src/components/Header.jsx`: header with logo and title
- `src/components/Results.jsx`: derives results with `calculateInvestmentResults` and shows them in a table (table, thead, tbody, tr, th, td)

**Harshil Thumar: input side**
- `src/components/UserInput.jsx`: the four input fields
- `src/App.jsx`: stores the user input in state, handles changes, and shows the info message when the duration is less than 1

**Both:** testing against the expected output (10000 / 300 / 5.5 / 12)

## Run it

```
npm install
npm run dev
```
