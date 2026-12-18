# Data Engineering & Analytics Excellence - Team Profile Showcase

## 📸 Application Screenshots

This folder contains screenshots of the Team Profile Showcase application, demonstrating the key pages and features.

---

## 🏠 Home Page

### 1. Hero Section (`01-HomePage-Hero.png`)
- Application header with navigation
- Main hero banner featuring "Data Engineering & Analytics Excellence"
- Subtitle: "Strategic Data Engineering Team - RSI"
- Call-to-action button: "Explore Team Directory"
- Features team icon in the hero section

### 2. Statistics Section (`02-HomePage-Stats.png`)
Displays key team metrics in cards:
- **Total Members**: 23
- **Data Engineers**: 17
- **Data Analysts**: 6
- **Locations**: 4 (Pune, Bangalore, Noida, Chennai)

### 3. Organization Structure Tree (`03-HomePage-OrgTree.png`)
Interactive organizational hierarchy showing:
- **Root**: Data Engineering & Analytics Excellence (23 total)
- **Data Engineering Branch** (17 members) with member count badge - with experience levels:
  - 1-3 Years
  - 3-5 Years
  - 5-8 Years
  - 8-12 Years
  - 12+ Years
- **Data Analyst Branch** (6 members) with member count badge - with experience levels:
  - 1-3 Years
  - 3-5 Years
  - 5-8 Years
  - 8-12 Years
  - 12+ Years

**Visual Design Features**:
- **Enhanced Organization Structure**: Category nodes feature prominent member count badges with semi-transparent backgrounds
- **Gradient Effects**: Blue-to-orange gradient backgrounds on category nodes for visual depth
- **Animated Root Node**: Floating animation on the root node for visual interest
- **Professional Typography**: Bold headings with improved font sizing and letter spacing
- **Connection Lines**: Visual lines connecting parent and child nodes
- **Responsive Design**: Adapts to mobile and tablet viewports with adjusted spacing

**Features**: 
- Interactive links to navigate directly to team directory
- Clicking any experience level automatically expands that section in Team Directory
- Professional tree visualization with RSI branding colors
- Smooth hover effects with scale transforms
- Glowing box shadows for depth perception

---

## 👥 Team Directory Page

### 4. Header Section (`04-TeamDirectory-Header.png`)
- Page title: "Team Directory"
- Subtitle: "Explore our talented team members and their profiles"
- Professional header design with RSI branding

### 5. Data Engineering Section (`05-TeamDirectory-DataEngineering.png`)
Displays Data Engineers organized by experience level:
- **1-3 Years Experience** (2 members)
- **3-5 Years Experience** (10 members)
- **5-8 Years Experience** (2 members)
- **12+ Years Experience** (1 member)

**Features for each employee card**:
- Profile avatar with initials
- Full name and designation
- Employee ID
- Years of experience
- Primary skills (Databricks, Snowflake, etc.)
- Email address (clickable)
- Mobile number
- Location
- Assigned project (if applicable, shown as green badge)
- Resume button (blue when available, gray when N/A)

**Expandable/Collapsible**: 
- Role sections can be collapsed/expanded
- Experience levels can be collapsed/expanded
- Default: All sections expanded for easy browsing

### 6. Data Analyst Section (`06-TeamDirectory-DataAnalyst.png`)
Displays Data Analysts organized by experience level:
- **1-3 Years Experience** (1 member)
- **3-5 Years Experience** (3 members)
- **5-8 Years Experience** (2 members)

**Note**: Data Analysts do not have members in the 8-12 Years or 12+ Years categories, so those sections are hidden to keep the interface clean.

**Features**: Same as Data Engineering section with employee cards showing all details

---

## 🎨 Design Features

### RSI Branding
- **Primary Color**: #003366 (Dark Blue)
- **Secondary Color**: #0066cc (Blue)
- **Accent Color**: #ffb81c (Gold)
- Professional and corporate appearance

### User Experience
- **Responsive Design**: Works on desktop and mobile devices
- **Interactive Elements**: 
  - Collapsible sections with chevron icons
  - Hover effects on interactive elements
  - Smooth scrolling navigation
  - Modal popups for resume viewing
- **Data Organization**: 
  - Hierarchical grouping by role and experience
  - Only sections with actual data are displayed
  - Clear member counts at each level

### Resume Handling
- **PDF Support**: PDFs displayed in-browser modal viewer
- **DOCX Support**: Word documents show appropriate messaging with download/open options
- **Fallback**: "Resume N/A" message for employees without resumes
- **Availability**: 6 out of 23 employees (26%) have available resumes

---

## 📊 Data Summary

### Distribution by Role
| Role | Count | Experience Ranges |
|------|-------|-------------------|
| Data Engineering | 17 | 1-3, 3-5, 5-8, 12+ |
| Data Analyst | 6 | 1-3, 3-5, 5-8 |
| **Total** | **23** | - |

### Distribution by Experience Level
| Experience Level | Data Engineering | Data Analyst | Total |
|-----------------|------------------|--------------|-------|
| 1-3 Years | 2 | 1 | 3 |
| 3-5 Years | 10 | 3 | 13 |
| 5-8 Years | 2 | 2 | 4 |
| 8-12 Years | 2 | 0 | 2 |
| 12+ Years | 1 | 0 | 1 |
| **Total** | **17** | **6** | **23** |

### Geographical Distribution
- **Pune**: 10 employees
- **Bangalore**: 7 employees
- **Noida**: 4 employees
- **Chennai**: 2 employees

---

## 🔧 Technology Stack

- **Frontend**: React with Vite
- **Routing**: React Router for page navigation
- **UI Components**: Custom React components (EmployeeCard, ResumeModal)
- **Data**: JSON-based employee and resume mapping data
- **PDF Viewer**: PDF.js for in-browser PDF viewing
- **Styling**: Custom CSS with RSI branding colors

---

## 📝 Notes

- Screenshots are taken at 1200x900px viewport resolution
- Application supports navigation between Home and Team Directory pages
- Clicking experience level nodes in the organization tree automatically navigates to and expands that section in Team Directory
- All employee data is loaded from JSON files for easy updates
- Resume files are stored separately and referenced via JSON mapping for flexibility

---

**Last Updated**: December 16, 2026

**Project**: Data Engineering & Analytics Excellence Team Profile Showcase - RSI
