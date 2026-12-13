# Stravolt

Live telemetry and trip history for Tesla owners. Rails 8.1 with React on Rails,
Rspack, and Tailwind CSS v4.

## Requirements

- Ruby 3.4.8
- Node.js 20
- SQLite

## Setup

```bash
bin/setup
```

`bin/setup` installs gems and npm packages, prepares the database, and starts
`bin/dev`. `bin/dev` runs the Rails server, the Rspack client and server
bundles, and the Tailwind watcher. The landing page is server rendered, so the
server bundle is required in development and production.

## Tests

```bash
npm run build:test
bundle exec rspec
```

## Where things live

- `app/javascript/src/LandingPage` contains the React landing page.
- `app/views/layouts/landing.html.erb` is the marketing layout.
- `lib/assets/stylesheets/landing.css` holds the landing page type, color, and motion tokens.
- `public/404.html` is the branded not found page.
- Legal pages live in `app/views/legal`.
