# Quick Integration Guide - Data Engineering Hierarchy

## 🚀 Integration Steps

### Step 1: Import the Component

Add this to your page component (e.g., `src/pages/HierarchyPage.jsx`):

```jsx
import DataEngineeringHierarchy from '../components/DataEngineeringHierarchy';
```

### Step 2: Add Navigation Link

In your main navigation, add:

```jsx
<Link to="/hierarchy">Data Engineering Hierarchy</Link>
```

### Step 3: Add Route

In your router setup (e.g., `src/main.jsx` or `src/App.jsx`):

```jsx
import HierarchyPage from './pages/HierarchyPage';

<Route path="/hierarchy" element={<HierarchyPage />} />
```

### Step 4: Create the Page Component

Create `src/pages/HierarchyPage.jsx`:

```jsx
import { useEffect, useState } from 'react';
import DataEngineeringHierarchy from '../components/DataEngineeringHierarchy';

export default function HierarchyPage() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch('/employees.json')
      .then((res) => res.json())
      .then((data) => setEmployees(data));
  }, []);

  return (
    <div className="hierarchy-page">
      <DataEngineeringHierarchy employees={employees} />
    </div>
  );
}
```

---

## 📁 File Locations

### New Files Added:

```
team-profile/
├── public/
│   └── hierarchy_mapping.json              ← Configuration & level definitions
│
├── src/
│   ├── components/
│   │   └── DataEngineeringHierarchy.jsx    ← Main component
│   │
│   └── styles/
│       └── DataEngineeringHierarchy.css    ← Styling
│
├── docs/
│   └── DATA_ENGINEERING_HIERARCHY.md       ← Detailed documentation
│
└── HIERARCHY_IMPLEMENTATION.md             ← Implementation summary
```

---

## 🎨 Component Features

### Interactive Features:
- **Click on any level card** to expand and show:
  - List of all designations at that level
  - All team members at that level
  - Employee IDs and years of experience
  - Current designation

### Visual Indicators:
- **Color-coded levels** for quick identification
- **Team size** at each level
- **Experience range** for each level
- **Statistics** showing employee & designation counts

### Responsive Design:
- Adapts to desktop, tablet, and mobile
- Touch-friendly on mobile devices
- Grid layout adjusts automatically

---

## 📊 Data Structure

### hierarchy_mapping.json

```json
{
  "data_engineering_hierarchy": {
    "levels": [
      {
        "level": 1,
        "title": "Data Engineer",
        "experience_range": "0-4 years",
        "experience_min": 0,
        "experience_max": 4,
        "designations": ["Databricks Developer", "Snowflake Developer", ...],
        "description": "..."
      },
      // ... more levels
    ],
    "skills_by_level": { ... },
    "technology_stack": { ... }
  }
}
```

### Component Props:

```jsx
<DataEngineeringHierarchy employees={Array} />
```

**Props:**
- `employees` (required): Array of employee objects from employees.json

**Employee Object Format:**
```json
{
  "name": "Employee Name",
  "emp_id": "20351",
  "designation": "Snowflake Lead",
  "experience_years": 4.7,
  "experience_range": "3-5",
  "role_category": "Data Engineering",
  "primary_skills": "Snowflake",
  ...
}
```

---

## 🎯 Categorization Logic

The component automatically categorizes employees using this logic:

```javascript
if (experience >= 12) {
  if (designation === "Technical Project Manager") {
    level = 5; // TPM
  } else {
    level = 4; // Architect
  }
} else if (experience >= 11) {
  level = 4; // Architect
} else if (experience >= 8) {
  level = 3; // Tech Lead
} else if (experience >= 4) {
  level = 2; // Senior DE
} else {
  level = 1; // Data Engineer
}
```

---

## 💡 Customization Options

### Change Level Colors

In `DataEngineeringHierarchy.jsx`, modify the `getLevelColor` function:

```jsx
const getLevelColor = (level) => {
  const colors = {
    1: '#3498db', // Blue - Change here
    2: '#2ecc71', // Green - Change here
    3: '#f39c12', // Orange - Change here
    4: '#e74c3c', // Red - Change here
    5: '#9b59b6', // Purple - Change here
  };
  return colors[level] || '#95a5a6';
};
```

### Add More Levels

1. Update `hierarchy_mapping.json` with new level definition
2. Update component's categorization logic
3. Add new color to `getLevelColor` function

### Filter by Designation

Add a filter dropdown to show only specific designations:

```jsx
const [selectedDesignation, setSelectedDesignation] = useState(null);

// In component:
{selectedLevel === level.level && (
  <div className="level-details">
    {/* Show filtered employees */}
  </div>
)}
```

---

## 🧪 Testing

### Manual Testing:
1. Load page at `/hierarchy`
2. Verify all 5 level cards appear
3. Click each level to expand
4. Verify employee list matches expectations
5. Test on mobile devices

### Expected Results:
- Level 1: 20 Data Engineers
- Level 2: 8 Senior Data Engineers
- Level 3: 2 Tech Leads
- Level 4: 5 Technical Architects
- Level 5: 1 Technical Project Manager
- **Total: 34 Data Engineers**

---

## 🐛 Troubleshooting

### Component doesn't show employees:
- Check that `employees.json` is loaded correctly
- Verify employee `role_category` is "Data Engineering"
- Check browser console for errors

### Styling looks broken:
- Ensure `DataEngineeringHierarchy.css` is imported
- Check that CSS file path is correct
- Clear browser cache

### Experience parsing errors:
- Component handles "4+", "8+", "15+" format automatically
- Numeric values work as-is
- Check employees.json for unusual formats

---

## 📱 Mobile Optimization

The component is fully responsive:
- **Desktop:** 4+ columns grid
- **Tablet:** 2-3 columns
- **Mobile:** Single column
- Touch-friendly expandable cards
- Scrollable employee lists

---

## ♿ Accessibility

- Semantic HTML structure
- Color contrast compliant
- Keyboard navigation support
- Descriptive labels
- ARIA-friendly markup

---

## 🔄 Data Updates

When `employees.json` is updated:
1. Component automatically re-categorizes employees
2. Level counts update in real-time
3. New designations appear in level cards
4. No code changes needed

---

## 📞 Support

For questions or issues:

1. **Check Documentation:** `docs/DATA_ENGINEERING_HIERARCHY.md`
2. **Review Code:** `src/components/DataEngineeringHierarchy.jsx`
3. **Check Configuration:** `public/hierarchy_mapping.json`

---

**Version:** 1.0  
**Last Updated:** 2026-12-18  
**Status:** ✅ Production Ready
