# SLV Events Package Recommendation Assistant

A front-end app for an event management business. Customers enter event
type, budget, guest count, location, and required services; the app recommends
the best-fit SLV Events package with clear reasoning and add-on suggestions.

## Project Topic

AI Event Package Recommendation Assistant

## Features

- Multipage React Router app
- Controlled recommendation form with validation
- Frontend-only package scoring logic
- Recommendation result with estimated cost and reasoning
- Suggested add-ons for missing or premium services
- Package comparison table
- Responsive layout for desktop and mobile screens

## Routes

- `/` - Home and assistant overview
- `/assistant` - Package recommendation assistant
- `/packages` - Package catalog and comparison
- `/benefits` - Business value and workflow
- `/signin` - Returning customer sign in
- `/signup` - Customer account creation with saved details

## Tech Stack

- React
- Vite
- CSS

## Setup

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm.cmd run dev
```

Create a production build:

```bash
npm.cmd run build
```

Run lint checks:

```bash
npm.cmd run lint
```
