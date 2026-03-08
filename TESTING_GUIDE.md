# YKS Coaching Platform - Testing Guide

## Quick Start

The YKS Coaching Platform now includes 4 new modules. Here's how to test them:

---

## 🔐 Login Credentials for Different Roles

### Admin Access (Full System Control)
- **Email:** `admin@example.com`
- **Password:** `any`
- **Access:** All features + Admin Panel

### Moderator Access
- **Email:** `moderator@example.com`
- **Password:** `any`
- **Access:** All features + Moderation Panel

### Mentor Access
- **Email:** `mentor@example.com`
- **Password:** `any`
- **Access:** All features + Mentor badge

### Student Access (Default)
- **Email:** `student@example.com` (or any other email)
- **Password:** `any`
- **Access:** Standard features

---

## 📍 New Module Routes

### 1. Study Roadmap
**Route:** `/roadmap`

**Features to Test:**
- ✅ View subject progress overview with progress bars
- ✅ See weak topics list with miss rates
- ✅ Add weak topics to roadmap
- ✅ Create and track milestones
- ✅ View progress timeline (stepper)
- ✅ Check weekly progress chart

**How to Test:**
1. Navigate to `/roadmap` or click "Roadmap" in navigation
2. View the subject progress dashboard
3. Click "Add to Roadmap" button
4. Fill out the modal (Subject, Topic, Target Date)
5. Submit and see the new item in milestones
6. Scroll through the progress timeline

**Mobile vs Web:**
- Mobile: Vertical card layout, bottom nav
- Web: Multi-column grid, top navigation

---

### 2. Study Groups
**Route:** `/groups`

**Features to Test:**
- ✅ View joined groups (My Groups tab)
- ✅ Discover new groups (Discover tab)
- ✅ Search for groups
- ✅ Create new group (public/private)
- ✅ View group details
- ✅ See group members and leaderboard
- ✅ View group posts

**How to Test:**
1. Navigate to `/groups` or click "Groups" in navigation
2. Switch between "My Groups" and "Discover" tabs
3. Click "Create Group" button
4. Fill in group details (name, subject, type)
5. Click on any group card to view details (`/groups/1`)
6. Explore tabs: Posts, Members, Leaderboard
7. Test search functionality

**Mobile vs Web:**
- Mobile: Full-width cards, stacked layout
- Web: 2-column grid layout

---

### 3. Study Calendar
**Route:** `/calendar`

**Features to Test:**
- ✅ View month calendar with events
- ✅ Switch to week view for details
- ✅ Navigate between months
- ✅ Add study sessions with time/duration
- ✅ Add milestones
- ✅ See event status (completed/scheduled/missed)
- ✅ View upcoming events summary
- ✅ Check statistics

**How to Test:**
1. Navigate to `/calendar` or click "Calendar" in navigation
2. View the current month (March 2026)
3. Click "Add Event" button
4. Fill in event details:
   - Type: Study Session or Milestone
   - Subject: Mathematics, Physics, etc.
   - Topic: e.g., "Logarithms"
   - Date and Time
   - Duration (for study sessions)
5. Submit and see event appear on calendar
6. Toggle between Month and Week views
7. Navigate to previous/next months
8. Check the statistics cards at bottom

**Color Coding:**
- Black background = Completed
- White with black border = Scheduled
- Red border = Missed
- 🎯 icon = Milestone
- 📚 icon = Study session

**Mobile vs Web:**
- Mobile: View toggle buttons, full-width calendar
- Web: Side-by-side view toggle, larger calendar grid

---

### 4. Enhanced Admin Panel
**Route:** `/admin` (Admin role required)

**Features to Test:**
- ✅ View system dashboard (stats, charts)
- ✅ Manage users (search, view, edit roles)
- ✅ View activity logs
- ✅ Review flagged content
- ✅ Configure point economy
- ✅ Set system limits
- ✅ Enable maintenance mode

**How to Test:**
1. **Login as Admin:** Use `admin@example.com`
2. Navigate to `/admin` or click "Admin" in web header
3. **Dashboard Tab:**
   - View total users, active users, new registrations
   - Check user growth chart
   - Review system health metrics
4. **Users Tab:**
   - Search for users
   - View user table (web) or cards (mobile)
   - Click "Change Role" to modify user permissions
   - Test suspend/ban actions
5. **Activity Logs Tab:**
   - Review admin actions history
   - Check timestamps and details
6. **Moderation Tab:**
   - View flagged posts (3 mock items)
   - Test Review/Remove/Dismiss actions
   - Click "Go to Full Moderation Panel"
7. **Settings Tab:**
   - Adjust point economy values:
     - Post question cost
     - Answer reward
     - Daily login bonus
     - Study session points
   - Set system limits:
     - Max posts per day
     - File upload size
     - Session timeout
   - Toggle maintenance mode

**Access Control:**
- Non-admin users see "Access Denied" screen
- Only admin@example.com has full access

**Mobile vs Web:**
- Mobile: Tabbed interface, card-based user list
- Web: Full table view for users, side-by-side stats

---

## 🧭 Navigation Testing

### Mobile Bottom Navigation
Order: Home → Roadmap → Study → Groups → Profile

**Test:**
1. Switch to mobile view using View Mode Toggle
2. Check bottom nav is visible and fixed
3. Click each icon and verify navigation
4. Verify active state (black background)

### Web Header Navigation
Order: Dashboard → Roadmap → Study → Exams → Calendar → Groups → Community → Leaderboard

**Test:**
1. Switch to web view using View Mode Toggle
2. Check top nav bar with all links
3. Verify admin/moderator button appears for respective roles
4. Click each nav item and verify routing
5. Check active state (black background, white text)

---

## 📱 View Mode Toggle

**How to Test:**
1. Look for "Mobile" / "Web" toggle in bottom-right corner
2. Click to switch between views
3. Verify layout changes:
   - Mobile: Single column, bottom nav, smaller cards
   - Web: Multi-column, top nav, larger grids
4. Test on all new pages

---

## 🔗 Integration Testing

### Roadmap ↔ Mock Exams
1. Go to `/exams` and view an exam detail
2. Look for "Add to Roadmap" button on weak topics
3. Click to add topic to roadmap
4. Navigate to `/roadmap` and verify it appears

### Roadmap ↔ Calendar
1. Create a milestone in `/roadmap` with a target date
2. Navigate to `/calendar`
3. Find the milestone on the calendar (🎯 icon)

### Groups ↔ Community
1. Create a post from within a group
2. Navigate to `/community`
3. Verify post appears with group badge

### Calendar ↔ Study Sessions
1. Add a study session in `/calendar`
2. Complete the session
3. Check that it counts in `/study/analytics`

### Admin ↔ Moderation
1. Login as admin
2. View flagged content in `/admin` (Moderation tab)
3. Click "Go to Full Moderation Panel"
4. Verify it navigates to `/moderation`

---

## 🎨 Design Verification

### Wireframe Style Checklist
- ✅ Black borders (2px solid)
- ✅ Black and white color scheme
- ✅ No gradients or shadows
- ✅ Card-based layouts
- ✅ Clear typography hierarchy
- ✅ Consistent spacing
- ✅ Lucide React icons

### Responsive Breakpoints
- Mobile: < 768px
- Web: ≥ 768px

---

## 🐛 Known Mock Data

### Users (Admin Panel)
- ahmet_yks2026 (student, 1250 pts)
- zeynep_study (student, 1180 pts)
- moderator_can (moderator, 500 pts)
- mentor_ayse (mentor, 800 pts)
- demo_user (student, 450 pts)
- banned_user (banned, 50 pts)

### Study Groups
- TYT Math Warriors (24 members, public, you are admin)
- Physics Study Crew (18 members, private, you are member)
- Chemistry Excellence (32 members, public)

### Calendar Events (March 2026)
- March 3: Mathematics - Logarithms (14:00, completed)
- March 5: Physics - Optics (16:00, scheduled)
- March 7: Chemistry - Acids (10:00, scheduled)
- March 10: Milestone - Complete Logarithms
- March 2: Physics - Mechanics (15:00, missed)

### Roadmap Subjects
- Mathematics: 60% complete (12/20 topics)
- Physics: 50% complete (8/16 topics)
- Chemistry: 43% complete (6/14 topics)
- Biology: 71% complete (10/14 topics)

---

## 📋 Testing Checklist

### Roadmap Module
- [ ] View subject progress
- [ ] Add topic to roadmap
- [ ] Create milestone
- [ ] View progress timeline
- [ ] Check charts

### Study Groups Module
- [ ] Browse joined groups
- [ ] Discover new groups
- [ ] Create new group
- [ ] View group detail
- [ ] Check group leaderboard
- [ ] Search groups

### Calendar Module
- [ ] View month calendar
- [ ] Switch to week view
- [ ] Add study session
- [ ] Add milestone
- [ ] Navigate months
- [ ] View statistics

### Admin Panel Module
- [ ] View dashboard stats
- [ ] Search users
- [ ] Change user role
- [ ] View activity logs
- [ ] Review flagged content
- [ ] Configure point economy
- [ ] Set system limits

### Cross-Module
- [ ] Mobile view on all pages
- [ ] Web view on all pages
- [ ] Navigation between modules
- [ ] View mode toggle works
- [ ] Role-based access control

---

## 🚀 Quick Test Flow

1. **Start:** Login as admin (`admin@example.com`)
2. **Dashboard:** Click "Roadmap" in quick tools
3. **Roadmap:** Add a milestone, view progress
4. **Calendar:** Click "Calendar" in nav, add event
5. **Groups:** Navigate to groups, view group detail
6. **Admin:** Click "Admin" in header, explore all tabs
7. **Switch:** Toggle to mobile view, test navigation
8. **Logout:** Test with student account

---

## 💡 Pro Tips

- Use the View Mode Toggle to test responsive layouts quickly
- Login with different role emails to test access control
- Check the browser console for any errors
- All forms are mockups - submissions show success but don't persist
- The calendar is hardcoded to March 2026 for consistent testing
- Point values and stats are static mock data

---

## 🎯 Success Criteria

✅ All routes accessible
✅ No console errors
✅ Mobile and web layouts render correctly
✅ Role-based access works
✅ Navigation is intuitive
✅ Wireframe aesthetic is consistent
✅ Empty states display properly
✅ Modals open and close
✅ Forms are functional (mock submissions)

---

## 📞 Need Help?

- Check `/guidelines/NEW_MODULES_DOCUMENTATION.md` for detailed feature specs
- Review `/src/app/routes.tsx` for all available routes
- Inspect `/src/app/context/AppContext.tsx` for state management
- Look at component files in `/src/app/pages/` for implementation details

**Happy Testing! 🎉**
