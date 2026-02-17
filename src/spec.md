# Specification

## Summary
**Goal:** Build a mobile-first smart farming dashboard app with monitoring, advisory tools, disease scanning, onboarding-based farm profile setup, offline awareness, and voice-assisted navigation, all wired to a single deterministic Motoko backend.

**Planned changes:**
- Create a mobile-first app shell with a fixed bottom tab bar (Home, Monitor, Scan, Advisory, Profile), icon + label navigation, and minimal large-type UI.
- Apply a cohesive AgriTech visual theme (green/earth tones) with consistent spacing, typography, and alert semantics (Green/Orange/Red).
- Implement Home (Smart Dashboard) with cards for Soil Moisture, Temperature & Humidity, Weather Forecast, Irrigation Alert, Recommended Crop, plus a Farm Health Score indicator and color-coded alerts.
- Implement Monitor screen with real-time-style sensor layout, last-updated timestamp, and progress bars/simple charts; use polling (no websockets).
- Implement Advisory (AI Crop Recommendation) form (Soil Type, Water Availability, Season, Land Size) with validation and an output card (Best Crop, Suitability Score, Expected Yield, Risk Level).
- Implement Scan (Disease Detection) with image upload/camera capture (when supported), plus empty/loading/result states showing Disease Name, Confidence Level, Treatment Suggestions, and Preventive Measures.
- Implement irrigation advisor recommendations derived from soil moisture and weather, including a “not required for the next 48 hours” style message when applicable, using the same severity colors.
- Implement Weather Intelligence with a 7-day forecast, extreme-condition highlighting, and actionable advice derived from forecast data.
- Implement Alerts Center as a notification-style list including sample alerts (“High fungal risk”, “Heavy rain warning”, “Ideal sowing window”) with severity coloring.
- Implement first-run onboarding to create a Farm Profile (farm name, location, primary crop, land size, soil type, irrigation type), and allow view/edit under Profile.
- Add an app-wide offline indicator (Online/Offline + “Last synced: …”) and cache latest fetched data for key screens to display last-known values when offline.
- Add a floating voice assistant button to start/stop listening and support voice commands for tab navigation and filling at least one advisory field (e.g., Season).
- Implement a single Motoko backend actor exposing typed APIs for sensors, alerts, weather forecast, irrigation recommendation, crop recommendation, farm profile save/load with stable persistence, and mocked disease scan analysis.
- Wire all screens to backend APIs using React Query (or equivalent), with loading/empty/error states and English-only user-facing text.

**User-visible outcome:** Users can onboard to set up their farm profile, navigate via a bottom tab bar, view a smart farm dashboard and live-like sensor monitor, get crop and irrigation recommendations, scan a crop image for mocked disease results, review weather intelligence and alerts, use a basic voice assistant for navigation/field input, and see cached last-known data with an offline/last-synced indicator.
