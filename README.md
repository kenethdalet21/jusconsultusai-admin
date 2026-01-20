# JusConsultus AI Admin Panel

A static HTML/CSS/JS admin panel for managing the JusConsultus AI legal research platform.

## Features

- **Dashboard**: Overview of platform statistics, user growth, and revenue
- **User Management**: View, search, filter, and manage user accounts
- **Payments & Subscriptions**: Track payments and manage subscription status
- **Legal Database**: Upload and manage legal documents
- **Site Content (CMS)**: Edit website content including hero, features, pricing, and more
- **Settings**: Platform configuration, appearance, and data management

## Demo Credentials

- **Username**: `admin`
- **Password**: `ChangeMe123!`

## Pages

1. `login.html` - Admin authentication
2. `dashboard.html` - Main dashboard with stats
3. `users.html` - User management
4. `payments.html` - Payments and subscriptions
5. `legal-database.html` - Document management
6. `site-content.html` - CMS for website content
7. `settings.html` - Platform settings

## Tech Stack

- Pure HTML5, CSS3, and JavaScript
- No frameworks or dependencies
- localStorage for data persistence
- Responsive design with mobile support
- Dark mode support

## Local Development

Simply open `login.html` in your browser to start. No build process required.

## Data Storage

All data is stored in localStorage with the following keys:
- `jusconsultus_admin` - Admin session
- `admin_users` - User accounts
- `admin_payments` - Payment records
- `admin_subscriptions` - Subscription data
- `admin_documents` - Legal documents
- `admin_site_content` - CMS content
- `admin_settings` - Platform settings
- `admin_theme` - Theme preference

## Related Projects

- [JusConsultus AI User Website](https://github.com/kenethdalet21/jusconsultusai-web) - User-facing legal research platform

## License

© 2026 JusConsultus AI. All rights reserved.
