Product Requirements Document (PRD)
Product Name
Trip Cost Splitter (working name)

Overview
Trip Cost Splitter is a lightweight web application that helps groups (friends, students, coworkers, families) fairly split fuel costs for shared trips. Users enter trip details such as distance, vehicle mileage, number of people, and fuel price. The app calculates the total fuel cost and splits it equally, generating a clean, copy-ready text summary that can be shared directly in WhatsApp or other chat apps.

The product focuses on simplicity, transparency, and shareability, with zero sign-up required.

Problem Statement
People who travel together often rely on manual math or guesswork to split fuel costs. These calculations are confusing, time-consuming, and prone to mistakes, which can lead to disagreements and awkward conversations in group chats.

Existing solutions are often:

Overly complex
Slow to use for quick trips
Not designed for clean WhatsApp sharing
Goals & Objectives
Primary Goals
Help friends quickly and fairly split fuel costs without arguments or complex apps
Instantly calculate trip fuel expenses with minimal inputs
Make cost sharing transparent and easy to explain in group chats
Success Metrics
Time to calculate split: < 30 seconds
% of users copying the summary
Low bounce rate on first calculation
Target Users
Primary Users
College students sharing rides
Friends on road trips
Office carpools
Families traveling together
Casual ride-sharing groups
Secondary Users
Anyone who shares fuel costs for short or long trips
User Stories
As a user, I want to enter trip distance and mileage so I know how much fuel is consumed.
As a user, I want to input fuel price (or use local defaults) so the cost is accurate.
As a user, I want to enter number of people so the cost is split fairly.
As a user, I want to copy a formatted summary to WhatsApp so I don’t have to explain the math.
Core Features (MVP)
Included in MVP (Confirmed)
Copy-paste WhatsApp summary
Rounding control (₹1, ₹5, exact)
Include / exclude vehicle owner
Fuel type presets (Petrol / Diesel)
Location-based fuel price (auto, editable)
Mobile-first responsive design
1. Trip Input Form
Inputs (All user-controlled):

Distance (km)

Mileage (km/l)

Fuel price (₹/l)

Presets: Petrol / Diesel
Auto-filled by location (editable)
Number of people in vehicle

Configuration:

Include vehicle owner in split (toggle)
Rounding rule selector
2. Cost Calculation Logic
Formula:

Fuel needed = Distance ÷ Mileage
Total fuel cost = Fuel needed × Fuel price
Cost per person = Total cost ÷ Number of people
Rounding:

Configurable rounding applied to per-person amount
3. Results Display
Displayed clearly after calculation:

Total fuel cost
Each person pays (highlighted)
Summary of inputs used
4. Shareable WhatsApp Summary
One-tap Copy Summary button generates:

TRIP COST SPLIT
---------------
Total Cost: ₹322.2
Distance: 120 km
Mileage: 40 km/l
Fuel Price: ₹107.4/l
People: 3

SPLIT:
Each person pays: ₹107
(3 people paying including owner)
Plain text (WhatsApp-friendly)
No emojis by default (optional later)
UX & Design Requirements
Design Principles
Minimal
Calculator-first
Mobile-friendly
Retro / mono-typography feel
Style Reference
Background: Cream (#f4efea)
Text: Ink / dark gray (#383838)
Accent: Soft blue
Font: Mono / Inter hybrid
Layout: Two-column on desktop, stacked on mobile
Technical Requirements
Frontend
HTML + CSS (Tailwind-style utility classes)
Vanilla JS or lightweight framework
Fully client-side (no backend required for MVP)
Browser Support
Modern mobile & desktop browsers
Non-Goals (Out of Scope for MVP)
User accounts
Expense history
Payments or wallets
Multi-currency support
Future Enhancements
Auto-detect fuel prices by location
Save/share trip links
Split excluding owner
Multiple vehicles
Multi-currency support
PWA / offline support
Risks & Considerations
Fuel prices vary frequently → allow easy override
Rounding disputes → make rounding transparent
Trust → show calculation breakdown clearly
Launch Criteria
Accurate calculations
Copy summary works across devices
Responsive layout
Clear error handling for invalid inputs
