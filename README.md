# Investment Calculator

This is our final project for the React course. It was made by **Henil Patel** and **Harshil Thumar**.

The app is an investment calculator. You type in how much money you start with, how much you add every year, the return you expect and how many years you want to invest. It then shows a table with how your money grows each year.

## Features

- Header with the app logo and title
- Four input fields: Initial Investment, Annual Investment, Expected Return and Duration
- The results table updates right away when you change any value
- The table shows the year, investment value, interest for that year, total interest and invested capital
- If the duration is less than 1, a message asks you to enter a valid duration instead of showing the table

## Who did what

**Henil Patel**
- Set up the starter project
- Made the Header component
- Made the Results component that calculates the results and shows them in the table

**Harshil Thumar**
- Made the UserInput component with the four input fields
- Made the App component that stores the input in state and shows the message for an invalid duration

We tested the app together using the example from the assignment.

## Example

With an initial investment of 10000, an annual investment of 300, a 5.5% expected return and a duration of 12 years, the investment grows to $23,928 after 12 years.

## Built with

- React
- Vite
- JavaScript and CSS

## How to run it

1. Download or clone the project
2. Open a terminal in the project folder
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:5173 in your browser
