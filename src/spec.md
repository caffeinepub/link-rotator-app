# Link Rotator App

## Overview
A link management application that allows users to manage a collection of links and provides a redirect service that rotates through them using different modes. The application uses Internet Identity for user authentication.

## Core Features

### Authentication
- Internet Identity integration for user authentication
- Login/logout functionality in the header
- User-specific data isolation - each user manages their own collection of links
- Authentication required to access dashboard and link management features

### Homepage/Landing Page
- Welcome landing page with app name and brief description (accessible without authentication)
- Hero section explaining the link rotation functionality
- Main call-to-action button directing users to the link management dashboard
- Clean, responsive design with purple/violet color scheme
- Subtle animations or illustrations fitting the link rotation theme
- Navigation to and from the main dashboard
- Header with Login button for unauthenticated users

### Link Management Interface
- Requires authentication to access
- Add new links with URL and optional label/description
- Edit existing links (URL and label)
- Delete links from the collection
- View all links in a table format with edit and delete controls
- Support for at least 20 links in the collection
- Header with Logout button for authenticated users

### Rotation Modes
- **Random Mode**: Redirects to a randomly selected link from the collection
- **Sequential Mode**: Redirects to links in order, cycling back to the first after the last
- User can switch between rotation modes via the interface

### Redirect Service
- Backend endpoint `/go` that performs the actual redirect
- Redirects users to the next link based on the selected rotation mode for the authenticated user
- Maintains state for sequential mode to track the last used link per user

### Analytics
- Track visit count for each link per user
- Display visit statistics in the link management interface
- Reset visit counts when links are deleted

### Privacy Policy
- Privacy Policy link in the footer
- Modal or page displaying placeholder privacy policy text
- Accessible from all pages of the application

## Backend Requirements
- Internet Identity authentication integration
- Store link collection with URLs, labels, and visit counts per authenticated user
- Store current rotation mode setting per user
- Store last used link index for sequential mode per user
- Provide redirect functionality through `/go` endpoint for authenticated users
- Update visit counts when links are accessed
- User data isolation - each user can only access their own links and settings

## Frontend Requirements
- Internet Identity authentication flow
- Header with Login button (when not authenticated) and Logout button (when authenticated)
- Homepage with hero section, app description, and call-to-action (accessible without authentication)
- Protected link management interface requiring authentication
- Table or list view showing all links with their visit counts
- Mode selection controls (random/sequential toggle)
- Form validation for URL inputs
- Privacy Policy modal or page with placeholder content
- Updated footer with Privacy Policy link
- Navigation between homepage and dashboard
- Responsive design for desktop and mobile use
- Purple/violet color scheme throughout the application
- Redirect unauthenticated users trying to access protected routes
