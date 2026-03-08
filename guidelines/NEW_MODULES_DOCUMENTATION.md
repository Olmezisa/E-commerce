# YKS Coaching Platform - Extended Module Documentation

## New Modules Added

### 1. Study Roadmap (`/roadmap`)
**Purpose**: Personal study planning and progress tracking

**Features**:
- **Subject Progress Overview**: Visual progress bars showing completed/in-progress/weak topics per subject
- **Weak Topics List**: Auto-populated from mock exam mistakes with miss rates
- **Study Milestones**: Goal-setting with target dates and progress tracking
- **Progress Timeline**: Week-by-week stepper visualization showing study journey
- **Subject-Specific Charts**: Weekly progress visualization by subject
- **Add to Roadmap**: Modal to add weak topics and set target dates

**User Flow**:
1. View subject progress dashboard
2. Identify weak topics from mistakes/exams
3. Add weak topics to roadmap with target dates
4. Track milestone progress
5. View timeline of completed/active/planned weeks

**Integration**:
- Links to Mock Exam detail to add weak topics
- Syncs with Calendar for milestone dates
- Reflects in analytics/dashboard

---

### 2. Study Groups (`/groups`)
**Purpose**: Collaborative learning and peer support

**Features**:
- **Group List**: Joined groups and discovery tab
- **Create Group**: Public/private groups with subject focus
- **Group Detail Page** (`/groups/:id`):
  - Member list with admin badges
  - Shared posts/discussions
  - Group-specific leaderboard
  - Join/invite system
- **Search Functionality**: Find groups by name/subject
- **Group Admin Role**: Manage members and settings

**Tabs**:
- My Groups: Shows joined groups with role (admin/member)
- Discover: Browse and join public groups or request private access

**User Flow**:
1. Browse or search for study groups
2. Join public group or request private group access
3. View group details and member activity
4. Create posts within group context
5. Compete in group leaderboard

**Integration**:
- Posts tagged with group ID
- Group points contribute to main leaderboard
- Notifications for group activity

---

### 3. Study Calendar (`/calendar`)
**Purpose**: Schedule and track study sessions and milestones

**Features**:
- **Month View**: Full calendar grid with event indicators
- **Week View**: Detailed daily breakdown with time slots
- **Event Types**:
  - Study Sessions (with time and duration)
  - Milestones (date-based goals)
- **Event Status**:
  - Completed (black background)
  - Scheduled (white with black border)
  - Missed (red border)
- **Add Event Modal**: Create study sessions with subject/topic/time
- **Navigation**: Month/week toggle with prev/next controls
- **Statistics**: Sessions completed, missed, and totals
- **Upcoming Events Summary**: Next 3 scheduled items

**User Flow**:
1. View monthly or weekly calendar
2. Add study session with subject, time, duration
3. Add milestones from roadmap
4. Mark sessions as completed
5. Review missed sessions
6. Track weekly/monthly totals

**Integration**:
- Syncs with Roadmap milestones
- Study sessions count toward analytics
- Reminders for upcoming sessions

---

### 4. Enhanced Admin Panel (`/admin`)
**Purpose**: Comprehensive system administration (Admin role only)

**Features**:

#### Dashboard Tab:
- **System Stats**: Total users, active users, new registrations, flagged content
- **User Growth Chart**: Monthly registration trends
- **Daily Active Users**: 7-day activity bar chart
- **System Health**: Uptime, response time, banned users count

#### Users Tab:
- **User Search**: Find users by username or email
- **User Management Table**: View all users with roles, points, status
- **Change Role**: Assign student/moderator/mentor/admin roles
- **Suspend/Ban**: User account controls
- Mobile: Card view with inline actions
- Web: Full table view

#### Activity Logs Tab:
- **Admin Actions**: Role changes, bans, content removal
- **Timestamp**: Date and time of each action
- **Performer**: Which admin performed the action
- **Details**: Specific changes made

#### Moderation Tab:
- **Flagged Content**: Posts reported by users
- **Report Count**: Number of reports per item
- **Reason**: Spam, harassment, misinformation
- **Actions**: Review, remove, dismiss
- **Link to Full Moderation Panel**

#### Settings Tab:
- **Point Economy**:
  - Post question cost
  - Answer reward points
  - Daily login bonus
  - Study session points
- **System Limits**:
  - Max posts per day
  - Max file upload size (MB)
  - Session timeout (minutes)
- **Maintenance Mode**: Enable/disable system access

**Access Control**: 
- Only users with `role: 'admin'` can access
- Displays "Access Denied" for non-admins
- Shield icon in web header for quick access

**User Flow (Admin)**:
1. Log in with admin@example.com
2. View system dashboard and stats
3. Search and manage users
4. Assign roles or suspend accounts
5. Review flagged content
6. Adjust point economy settings
7. Configure system limits

---

## Navigation Updates

### Bottom Navigation (Mobile):
- Home (Dashboard)
- Roadmap
- Study
- Groups
- Profile

### Web Header:
- Dashboard
- Roadmap
- Study
- Exams
- Calendar
- Groups
- Community
- Leaderboard
- Admin/Moderation (role-based)

### Dashboard Quick Links:
- New "Study Tools" card with:
  - Roadmap
  - Calendar
  - Study Groups
  - Resources

---

## Role-Based Access

### Student:
- All features except admin/moderation panels
- Can create and join groups
- View roadmap and calendar
- Standard community access

### Moderator:
- All student features
- Access to moderation panel (`/moderation`)
- Can review and remove flagged content
- Cannot access full admin panel

### Mentor:
- All student features
- Enhanced visibility in community (badge)
- Can provide verified answers

### Admin:
- Full system access
- Admin panel (`/admin`) access
- User management
- Point economy configuration
- System settings
- All moderation capabilities

---

## State Management

### New Context State:
```typescript
studyGroups: StudyGroup[]
roadmapItems: RoadmapItem[]
calendarEvents: CalendarEvent[]
```

### New Context Methods:
- `addStudyGroup(group)`
- `addRoadmapItem(item)`
- `addCalendarEvent(event)`

---

## Testing Access

### Admin Role:
- Email: `admin@example.com`
- Password: any
- Username: `admin_user`

### Moderator Role:
- Email: `moderator@example.com`
- Password: any
- Username: `moderator_user`

### Mentor Role:
- Email: `mentor@example.com`
- Password: any
- Username: `mentor_user`

### Student Role:
- Any other email
- Username: `demo_user`

---

## Integration Points

### Roadmap ↔ Mock Exams:
- Weak topics from exam analysis can be added to roadmap
- "Add to Roadmap" button on exam detail page

### Roadmap ↔ Calendar:
- Milestones sync to calendar as date markers
- Study topics show in calendar view

### Groups ↔ Community:
- Group posts appear in main community feed
- Tagged with group badge
- Group-specific discussion threads

### Calendar ↔ Study Sessions:
- Completed calendar events count in analytics
- Study tracking links to calendar

### Admin ↔ Moderation:
- Admins have full moderation access
- Flagged content appears in both panels
- Action logs track all admin/moderator actions

---

## UI/UX Patterns

### Consistent Wireframe Style:
- Black borders (2px/4px)
- Black & white color scheme
- Card-based layouts
- Clear typography hierarchy
- State indicators (completed/missed/pending)

### Responsive Design:
- Mobile: Single column, card stacks, bottom nav
- Web: Multi-column grids, side-by-side layouts, top nav

### Empty States:
- Icon + title + description + CTA button
- Encourages user action

### Loading States:
- Skeleton loaders for data-heavy sections
- Spinner for operations

### Error States:
- Clear error messaging
- Retry buttons where applicable

---

## Next Steps / Future Enhancements

1. **Notifications System**: Real-time alerts for group activity, calendar reminders
2. **Advanced Analytics**: Predictive scoring, weak topic recommendations
3. **Group Video Sessions**: Integration for live study sessions
4. **Calendar Reminders**: Push notifications for upcoming events
5. **Roadmap Templates**: Pre-built study plans by subject
6. **Point Shop**: Redeem points for rewards/badges
7. **Mobile App**: Native iOS/Android with offline support
8. **AI Study Assistant**: Personalized recommendations based on progress

---

## Architecture Notes

### File Structure:
```
/src/app/
  /pages/
    /roadmap/
      RoadmapScreen.tsx
    /groups/
      StudyGroupsScreen.tsx
      GroupDetailScreen.tsx
    /calendar/
      StudyCalendarScreen.tsx
    /admin/
      AdminScreen.tsx (enhanced)
  /components/
    /layout/
      BottomNav.tsx
      MobileHeader.tsx
      WebHeader.tsx
  /context/
    AppContext.tsx (extended with new state)
  routes.tsx (updated with new routes)
```

### Key Dependencies:
- React Router for navigation
- Lucide React for icons
- Context API for state management
- Tailwind CSS v4 for styling

---

## Total Screen Count: 30+

### Auth (5):
- Splash, Welcome, Register, Login, Onboarding

### Core (15):
- Dashboard
- Study List, Add Study, Analytics
- Exam List, Add Exam, Exam Detail
- Mistake List, Add Mistake, Mistake Detail
- Community, Create Post, Post Detail
- Leaderboard
- Profile
- Resources

### New (7):
- Roadmap
- Study Groups List
- Group Detail
- Study Calendar
- Enhanced Admin Panel
- Moderation Panel (existing)

### Utility (3):
- Main Layout
- Not Found
- Access Denied

---

## Conclusion

The YKS Coaching Platform now features a complete ecosystem for exam preparation with:
- ✅ Personal study planning (Roadmap)
- ✅ Collaborative learning (Study Groups)
- ✅ Time management (Calendar)
- ✅ System administration (Enhanced Admin Panel)
- ✅ Role-based access control
- ✅ Consistent low-fidelity wireframe design
- ✅ Full mobile + web responsive layouts
- ✅ Comprehensive state management

All modules integrate seamlessly with existing features and maintain the established design patterns.
