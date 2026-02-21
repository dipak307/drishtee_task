# Population Analytics Dashboard

A responsive React dashboard built using Vite that visualizes U.S. population data with search, sorting, comparison, interactive charts, and a favorites system.

🚀 Live Demo

🔗 https://dristree-task.netlify.app

🔗 GitHub Repository:
https://github.com/dipak307/drishtee_task

## Installation & Setup

- git clone https://github.com/dipak307/drishtee_task.git
- cd drishtee_task
- npm install
- npm run dev


## 🌐 API Handling

- The application attempts to fetch live population data from the DataUSA API.
- If the API fails or returns an invalid response, a fallback dataset is used inside the catch block to ensure the application remains functional.
- This ensures:

        - No broken UI

        - Graceful error handling

        - Continued usability

📁 Folder Structure
src/
 ├── assets
 ├── components
 │    ├── cards
 │    ├── chart
 │    ├── common
 │    ├── layout
 │    ├── search
 ├── context
 ├── data
 ├── hooks
 ├── pages
 ├── styles
 ├── utils

Built using React + Vite with clean component separation and modular architecture.

## ✨ Core Features
### 📊 Population Data Visualization

- Fetches U.S. population data from the DataUSA public API
- Displays yearly population in structured card format
- Calculates and shows percentage growth compared to the previous year
- Uses fallback dataset if API fails

### 🔎 Search & Sorting

- Real-time search by year

- 300ms debounce implemented using a custom useDebounce hook

Sorting by:
- Year (Ascending / Descending)
- Population (Ascending / Descending)

### 📈 Interactive Chart

Line and Bar chart toggle

Fully responsive chart layout

Clicking a chart data point highlights the corresponding year card

### 🔁 Year Comparison

Select any two years to compare

Displays:

Population difference
- Percentage growth between selected years
- Handles edge cases safely

### ⭐ Favorites System

- Add/remove years as favorites
- Favorites persisted using localStorage
- Filter view to display only favorite years

### 📱 Responsive Layout

- Sidebar navigation
- Mobile hamburger menu
- Mobile sidebar close button
- Fully responsive design

### ⏳ Loading & Error Handling

- Custom loading spinner
- Error state with retry functionality
- Graceful fallback if API is unavailable