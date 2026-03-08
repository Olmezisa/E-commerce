import { createBrowserRouter } from 'react-router';

// Auth pages
import { SplashScreen } from './pages/auth/SplashScreen';
import { WelcomeScreen } from './pages/auth/WelcomeScreen';
import { RegisterScreen } from './pages/auth/RegisterScreen';
import { LoginScreen } from './pages/auth/LoginScreen';
import { OnboardingScreen } from './pages/auth/OnboardingScreen';

// Dashboard
import { DashboardScreen } from './pages/dashboard/DashboardScreen';

// Study Tracking
import { StudyListScreen } from './pages/study/StudyListScreen';
import { AddStudyScreen } from './pages/study/AddStudyScreen';
import { StudyAnalyticsScreen } from './pages/study/StudyAnalyticsScreen';
import { StudyDetailScreen } from './pages/study/StudyDetailScreen';

// Mock Exams
import { ExamListScreen } from './pages/exams/ExamListScreen';
import { AddExamScreen } from './pages/exams/AddExamScreen';
import { ExamDetailScreen } from './pages/exams/ExamDetailScreen';

// Mistakes
import { MistakeListScreen } from './pages/mistakes/MistakeListScreen';
import { AddMistakeScreen } from './pages/mistakes/AddMistakeScreen';
import { MistakeDetailScreen } from './pages/mistakes/MistakeDetailScreen';

// Community
import { CommunityScreen } from './pages/community/CommunityScreen';
import { CreatePostScreen } from './pages/community/CreatePostScreen';
import { PostDetailScreen } from './pages/community/PostDetailScreen';

// Leaderboard
import { LeaderboardScreen } from './pages/leaderboard/LeaderboardScreen';

// Profile
import { ProfileScreen } from './pages/profile/ProfileScreen';

// Admin & Moderation
import { AdminScreen } from './pages/admin/AdminScreen';
import { ModerationScreen } from './pages/moderation/ModerationScreen';

// Resources
import { ResourcesScreen } from './pages/resources/ResourcesScreen';
import { ResourceDetailScreen } from './pages/resources/ResourceDetailScreen';

// Roadmap
import { RoadmapScreen } from './pages/roadmap/RoadmapScreen';

// Study Groups
import { StudyGroupsScreen } from './pages/groups/StudyGroupsScreen';
import { GroupDetailScreen } from './pages/groups/GroupDetailScreen';

// Calendar
import { StudyCalendarScreen } from './pages/calendar/StudyCalendarScreen';

// Layout wrapper component
import { MainLayout } from './pages/MainLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SplashScreen />,
  },
  {
    path: '/welcome',
    element: <WelcomeScreen />,
  },
  {
    path: '/register',
    element: <RegisterScreen />,
  },
  {
    path: '/login',
    element: <LoginScreen />,
  },
  {
    path: '/onboarding',
    element: <OnboardingScreen />,
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/dashboard',
        element: <DashboardScreen />,
      },
      // Study Routes
      {
        path: '/study',
        element: <StudyListScreen />,
      },
      {
        path: '/study/add',
        element: <AddStudyScreen />,
      },
      {
        path: '/study/analytics',
        element: <StudyAnalyticsScreen />,
      },
      {
        path: '/study/:id',
        element: <StudyDetailScreen />,
      },
      // Exam Routes
      {
        path: '/exams',
        element: <ExamListScreen />,
      },
      {
        path: '/exams/add',
        element: <AddExamScreen />,
      },
      {
        path: '/exams/:id',
        element: <ExamDetailScreen />,
      },
      // Mistake Routes
      {
        path: '/mistakes',
        element: <MistakeListScreen />,
      },
      {
        path: '/mistakes/add',
        element: <AddMistakeScreen />,
      },
      {
        path: '/mistakes/:id',
        element: <MistakeDetailScreen />,
      },
      // Analytics (placeholder)
      {
        path: '/analytics',
        element: <StudyAnalyticsScreen />,
      },
      // Resources
      {
        path: '/resources',
        element: <ResourcesScreen />,
      },
      {
        path: '/resources/:id',
        element: <ResourceDetailScreen />,
      },
      // Community
      {
        path: '/community',
        element: <CommunityScreen />,
      },
      {
        path: '/community/create',
        element: <CreatePostScreen />,
      },
      {
        path: '/community/post/:id',
        element: <PostDetailScreen />,
      },
      // Leaderboard
      {
        path: '/leaderboard',
        element: <LeaderboardScreen />,
      },
      // Profile/Settings
      {
        path: '/profile',
        element: <ProfileScreen />,
      },
      {
        path: '/settings',
        element: <ProfileScreen />,
      },
      // Moderation
      {
        path: '/moderation',
        element: <ModerationScreen />,
      },
      // Admin
      {
        path: '/admin',
        element: <AdminScreen />,
      },
      // Roadmap
      {
        path: '/roadmap',
        element: <RoadmapScreen />,
      },
      // Study Groups
      {
        path: '/groups',
        element: <StudyGroupsScreen />,
      },
      {
        path: '/groups/:id',
        element: <GroupDetailScreen />,
      },
      // Calendar
      {
        path: '/calendar',
        element: <StudyCalendarScreen />,
      },
    ],
  },
]);