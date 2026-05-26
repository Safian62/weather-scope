# Dev Weekends Fellowship 2026 — Answers

---

## 1. How to run the project

```bash
npm install
npm run dev

Then open:
http://localhost:5173

2. Stack choice

I used React with Vite because it allows fast development, reusable components, and efficient state management for dynamic UI like weather comparison dashboards.

Tailwind CSS was used for rapid UI development and responsive design.

Recharts was used for visualizing weather comparison data.

A worse choice would have been plain HTML/CSS/JS because managing multiple city states, API calls, and charts would become complex and unstructured.

3. One real edge case

Handled case: Invalid or empty city input.

File: src/components/SearchBar.jsx

If user submits an empty input, API call is prevented.

Without this, the app would send invalid requests to the API and return unnecessary errors or broken UI states.

4. AI usage
Used ChatGPT for:
structuring project architecture
improving UI layout ideas
debugging API integration issues
refining error handling logic

I modified AI-generated code by simplifying state logic in App.jsx and adjusting UI styling to match a consistent dark dashboard theme.

5. Honest gap

The current limitation is that the app does not support hourly or 7-day forecasts.

With additional time, I would integrate the OpenWeather forecast API and add time-series charts for deeper analysis.
```
