# Fitness First - Prototype Design

**Date:** 2025-12-23
**Purpose:** Client pitch prototype with mock data
**Platform:** Next.js with mobile viewport (390×844)

---

## Overview

A fully clickable prototype demonstrating an end-to-end fitness app journey: detailed onboarding → personalized daily view → recipe vault browsing. Bold, energetic visual design with wellness-balanced content.

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **State:** Zustand or React Context
- **Mock Data:** JSON files

---

## Project Structure

```
fitness-first/
├── app/
│   ├── layout.tsx          # Mobile viewport wrapper
│   ├── page.tsx             # Splash → redirects to onboarding
│   ├── onboarding/
│   │   └── page.tsx         # Multi-step onboarding flow
│   ├── plan/
│   │   └── page.tsx         # Generated plan reveal
│   ├── today/
│   │   └── page.tsx         # Daily view (meals + workout)
│   ├── recipes/
│   │   ├── page.tsx         # Recipe vault with filters
│   │   └── [id]/
│   │       └── page.tsx     # Recipe detail
│   ├── grocery/
│   │   └── page.tsx         # Grocery list
│   ├── profile/
│   │   └── page.tsx         # Profile placeholder
│   └── admin/
│       ├── layout.tsx       # Desktop admin layout (no mobile frame)
│       ├── page.tsx         # Admin dashboard
│       ├── recipes/
│       │   ├── page.tsx     # Recipe list/table
│       │   └── [id]/
│       │       └── page.tsx # Recipe add/edit form
│       ├── workouts/
│       │   ├── page.tsx     # Workout list/table
│       │   └── [id]/
│       │       └── page.tsx # Workout add/edit form
│       ├── plans/
│       │   └── page.tsx     # Plan logic controls
│       └── settings/
│           └── page.tsx     # Feature gating toggles
├── components/
│   ├── ui/                  # Buttons, cards, inputs, tabs
│   └── features/            # Onboarding steps, meal cards, etc.
├── data/
│   └── mock/                # JSON files for recipes, workouts, plans
├── lib/
│   └── store.ts             # User selections state
└── styles/
    └── globals.css          # Tailwind + custom properties
```

---

## Visual Design System

### Color Palette

| Name       | Value     | Usage                        |
|------------|-----------|------------------------------|
| Primary    | `#FF4D00` | CTAs, highlights, active states |
| Secondary  | `#1A1A1A` | Text, headers                |
| Accent     | `#00D4AA` | Success, completion states   |
| Background | `#FFFFFF` | Clean canvas                 |
| Surface    | `#F5F5F5` | Cards, sections              |
| Muted      | `#737373` | Secondary text               |

### Typography

- **Headlines:** Inter Black (900) - all caps for impact
- **Body:** Inter Medium (500) - clean readability
- **Accent:** Inter Bold (700) - buttons, labels

### Spacing & Sizing

- Screen edge padding: 24px
- Touch targets: minimum 48px
- Card border radius: 16px
- Button border radius: 12px

### Micro-interactions

- Button press: scale to 95%, quick bounce back
- Page transitions: slide left/right with fade
- Completion checkmarks: satisfying pop animation
- Progress bar: smooth fill with slight overshoot

---

## Screens

### 1. Onboarding Flow (8 screens)

**Screen 1 - Welcome**
- Hero text: "YOUR TRANSFORMATION STARTS NOW"
- Subtext: "Let's build a plan that fits your life"
- CTA: "Let's Go"

**Screen 2 - Name**
- "What should we call you?"
- Large text input

**Screen 3 - Goal**
- "What's your main goal?"
- 3 tappable cards: Fat Loss / Build Strength / Glow Up
- Visual icons for each

**Screen 4 - Plan Duration**
- "How long do you want to commit?"
- Horizontal pills: 4 weeks / 8 weeks / 12 weeks

**Screen 5 - Calories**
- "What's your daily calorie target?"
- Options: 1400 / 1600 / 1900 / 2200
- Helper: "Not sure? We recommend 1600 for most goals"

**Screen 6 - Diet Preferences**
- "Any diet preferences?"
- Multi-select cards: Plant-based / Eggs OK / Dairy OK / No restrictions

**Screen 7 - Workout Setup**
- "Where do you work out?"
- Options: Home / Gym / Both
- Equipment selection: dumbbells, bands, etc.

**Screen 8 - Generating Plan**
- Animated loading with motivational text
- 2-3 second fake delay → reveals plan

---

### 2. Plan Reveal

- Celebratory header: "YOUR PLAN IS READY"
- Summary card: goal, duration, daily calories
- Week 1 preview at a glance
- CTA: "Start Your Journey" → Daily View

---

### 3. Daily View

**Header:**
- Personalized greeting: "Hey {name}!"
- Today's date
- Week view: horizontal day pills (tappable)

**Meals Section:**
- Header: "TODAY'S MEALS"
- 3 stacked meal cards (Breakfast / Lunch / Dinner)
- Each card: photo, name, calories, prep time, completion checkbox
- Tap to expand: ingredients + instructions

**Workout Section:**
- Header: "TODAY'S WORKOUT"
- Single workout card: name, duration, difficulty, equipment, exercise count
- Tap to expand: exercise list with sets/reps
- "Start Workout" button (marks complete in prototype)

**Quick Actions:**
- "View Grocery List" button
- "Meal Prep Mode" button

**Progress:**
- Daily progress ring showing completion status

---

### 4. Recipe Vault

**Header:**
- Title: "RECIPE VAULT"
- Search bar

**Filters:**
- Primary: All / Breakfast / Lunch / Dinner / Snacks
- Secondary (expandable): Calories, Protein, Prep Time

**Grid:**
- 2-column card layout
- Each card: photo, name, calories, protein, time, favorite heart

**Paywall Demo:**
- After ~6 recipes, soft blur overlay
- "Unlock 200+ recipes with Premium"
- "See Plans" button

---

### 5. Recipe Detail

- Full-width hero image
- Recipe name + stats bar (calories, protein, time)
- Ingredients with checkboxes
- Step-by-step instructions
- "Add to My Plan" button → success toast

---

### 6. Grocery List

- Header: "THIS WEEK'S GROCERIES"
- Grouped by category: Produce / Protein / Dairy / Pantry
- Checklist with quantities
- "Share List" button → toast

---

### 7. Meal Prep Mode

- Simplified weekly meal view
- Grouped by prep similarity
- Timeline: what to prep when
- Static display for prototype

---

### 8. Profile

- User name + avatar placeholder
- Current plan summary
- "Upgrade to Premium" button
- Placeholder for pitch context

---

## Navigation

**Bottom Tab Bar (fixed):**
- Today (home icon) - Daily View
- Recipes (book icon) - Recipe Vault
- Profile (user icon) - Profile

Active: orange icon + label
Inactive: gray

---

## Admin CMS

**Route:** `/admin` (desktop-optimized, separate from mobile viewport)

### Dashboard
- Overview stats: total recipes, workouts, active content
- Quick links to manage sections

### Recipe Management
- **Table view:** name, calories, category, status (draft/published)
- **Actions:** Edit, Duplicate, Delete
- **Add/Edit form:**
  - Name, description, photo upload (mock)
  - Calories, protein, carbs, fat inputs
  - Prep time, cook time
  - Category tags (Breakfast/Lunch/Dinner/Snack)
  - Diet tags (Plant-based, Dairy-free, etc.)
  - Ingredients list (add/remove rows)
  - Instructions (step list)
  - Subscription tier: Free / Premium

### Workout Management
- **Table view:** name, duration, difficulty, equipment, status
- **Add/Edit form:**
  - Name, description
  - Duration, difficulty (Easy/Medium/Hard)
  - Equipment required (multi-select)
  - Location: Home / Gym / Both
  - Exercise list (add/remove, sets/reps per exercise)
  - Subscription tier: Free / Premium

### Plan Logic Controls
- Configure defaults per goal (Fat Loss, Strength, Glow Up)
- Calorie-to-meal mapping rules
- Workout frequency per goal
- For prototype: display-only config panel

### Feature Gating
- Toggle what's free vs premium
- Recipe vault access threshold
- Meal prep mode access
- Simple toggle switches for demo

---

## Mock Data Requirements

**Recipes (10-12):**
- Mix of breakfast, lunch, dinner
- Wellness-focused: grain bowls, lean proteins, vegetables
- Realistic calorie/macro counts
- Prep times: 10-45 minutes

**Workouts (7, one per day):**
- Mix of strength, cardio, core, rest day
- Home and gym variations
- 20-45 minute durations
- 4-8 exercises each

**Weekly Plan:**
- Pre-built plan matching onboarding defaults
- Coherent meal progression
- Varied workout schedule

---

## Interactivity Checklist

- [x] Onboarding steps through completely
- [x] Selections persist through flow
- [x] Plan generates based on inputs (mocked)
- [x] Day tabs switch daily content
- [x] Meal/workout cards expand
- [x] Completion checkboxes toggle
- [x] Recipe filters work
- [x] Recipe cards link to detail
- [x] Favorites toggle
- [x] Grocery list checkable
- [x] Page transitions animated
- [x] Paywall appears after scrolling
