import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireInput,
  WireSelect,
  WireModal,
  WireTabs,
} from '../../components/wireframe/WireComponents';
import { User, Shield, Bell, Lock, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state, logout } = useApp();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [profileData, setProfileData] = useState({
    username: state.user?.username || '',
    email: state.user?.email || '',
  });
  const [goalSettings, setGoalSettings] = useState({
    dailyTarget: '4',
    weeklyTarget: '28',
  });
  const [notifications, setNotifications] = useState({
    studyReminders: true,
    mistakeReview: true,
    communityReplies: true,
    weeklyReport: false,
  });

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully!');
  };

  const handleDeleteAccount = () => {
    logout();
    navigate('/');
    toast.success('Account deleted');
  };

  return (
    <div className="p-4 md:p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Profile & Settings</h1>

      <WireTabs
        tabs={[
          {
            label: 'Profile',
            content: (
              <div className="space-y-6">
                {/* Profile Info */}
                <WireCard title="Profile Information">
                  <div className="space-y-4">
                    <WireInput
                      label="Username"
                      value={profileData.username}
                      onChange={(value) => setProfileData({ ...profileData, username: value })}
                    />
                    <WireInput
                      label="Email"
                      type="email"
                      value={profileData.email}
                      onChange={(value) => setProfileData({ ...profileData, email: value })}
                    />
                    <div className="border-2 border-gray-300 p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield size={16} />
                        <span className="text-sm font-medium">Role:</span>
                      </div>
                      <p className="font-bold uppercase">{state.user?.role}</p>
                    </div>
                    <WireButton onClick={handleSaveProfile}>
                      <Save size={20} className="inline mr-2" />
                      Save Changes
                    </WireButton>
                  </div>
                </WireCard>

                {/* Stats */}
                <WireCard title="Your Stats">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="border-2 border-black p-3">
                      <p className="text-sm text-gray-600 mb-1">Points</p>
                      <p className="text-2xl font-bold">{state.user?.points || 0}</p>
                    </div>
                    <div className="border-2 border-black p-3">
                      <p className="text-sm text-gray-600 mb-1">Streak</p>
                      <p className="text-2xl font-bold">{state.user?.streak || 0} days</p>
                    </div>
                    <div className="border-2 border-black p-3">
                      <p className="text-sm text-gray-600 mb-1">Study Hours</p>
                      <p className="text-2xl font-bold">142h</p>
                    </div>
                    <div className="border-2 border-black p-3">
                      <p className="text-sm text-gray-600 mb-1">Mock Exams</p>
                      <p className="text-2xl font-bold">{state.mockExams.length}</p>
                    </div>
                  </div>
                </WireCard>
              </div>
            ),
          },
          {
            label: 'Goals',
            content: (
              <WireCard title="Study Goals">
                <div className="space-y-4">
                  <WireInput
                    label="Daily Study Target (hours)"
                    type="number"
                    value={goalSettings.dailyTarget}
                    onChange={(value) => setGoalSettings({ ...goalSettings, dailyTarget: value })}
                  />
                  <WireInput
                    label="Weekly Study Target (hours)"
                    type="number"
                    value={goalSettings.weeklyTarget}
                    onChange={(value) => setGoalSettings({ ...goalSettings, weeklyTarget: value })}
                  />
                  <WireButton onClick={() => toast.success('Goals updated!')}>
                    <Save size={20} className="inline mr-2" />
                    Save Goals
                  </WireButton>
                </div>
              </WireCard>
            ),
          },
          {
            label: 'Notifications',
            content: (
              <WireCard title="Notification Preferences">
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-3 border-2 border-black cursor-pointer hover:bg-gray-50">
                    <div>
                      <p className="font-medium">Study Reminders</p>
                      <p className="text-sm text-gray-600">Daily study time notifications</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.studyReminders}
                      onChange={(e) =>
                        setNotifications({ ...notifications, studyReminders: e.target.checked })
                      }
                      className="w-5 h-5"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 border-2 border-black cursor-pointer hover:bg-gray-50">
                    <div>
                      <p className="font-medium">Mistake Review Reminders</p>
                      <p className="text-sm text-gray-600">Spaced repetition notifications</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.mistakeReview}
                      onChange={(e) =>
                        setNotifications({ ...notifications, mistakeReview: e.target.checked })
                      }
                      className="w-5 h-5"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 border-2 border-black cursor-pointer hover:bg-gray-50">
                    <div>
                      <p className="font-medium">Community Replies</p>
                      <p className="text-sm text-gray-600">When someone responds to your posts</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.communityReplies}
                      onChange={(e) =>
                        setNotifications({ ...notifications, communityReplies: e.target.checked })
                      }
                      className="w-5 h-5"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 border-2 border-black cursor-pointer hover:bg-gray-50">
                    <div>
                      <p className="font-medium">Weekly Report</p>
                      <p className="text-sm text-gray-600">Summary of your weekly progress</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.weeklyReport}
                      onChange={(e) =>
                        setNotifications({ ...notifications, weeklyReport: e.target.checked })
                      }
                      className="w-5 h-5"
                    />
                  </label>

                  <WireButton onClick={() => toast.success('Notification preferences saved!')}>
                    <Save size={20} className="inline mr-2" />
                    Save Preferences
                  </WireButton>
                </div>
              </WireCard>
            ),
          },
          {
            label: 'Security',
            content: (
              <div className="space-y-6">
                <WireCard title="Change Password">
                  <div className="space-y-4">
                    <WireInput label="Current Password" type="password" placeholder="••••••••" />
                    <WireInput label="New Password" type="password" placeholder="••••••••" />
                    <WireInput label="Confirm New Password" type="password" placeholder="••••••••" />
                    <WireButton onClick={() => toast.success('Password updated!')}>
                      <Lock size={20} className="inline mr-2" />
                      Update Password
                    </WireButton>
                  </div>
                </WireCard>

                <WireCard title="Delete Account">
                  <p className="text-gray-600 mb-4">
                    This action cannot be undone. All your data will be permanently deleted.
                  </p>
                  <WireButton variant="danger" onClick={() => setShowDeleteModal(true)}>
                    <Trash2 size={20} className="inline mr-2" />
                    Delete Account
                  </WireButton>
                </WireCard>

                <WireCard title="Data & Privacy">
                  <p className="text-gray-600 mb-3">
                    Learn how we handle your data and privacy.
                  </p>
                  <WireButton variant="ghost">View Privacy Policy</WireButton>
                </WireCard>
              </div>
            ),
          },
        ]}
      />

      {/* Delete Account Modal */}
      <WireModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Account"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete your account? This action cannot be undone.
          </p>
          <div className="p-3 border-2 border-red-600 bg-red-50">
            <p className="font-medium text-sm">All your data will be permanently deleted:</p>
            <ul className="text-sm mt-2 space-y-1">
              <li>• Study sessions and analytics</li>
              <li>• Mock exam results</li>
              <li>• Mistake pool</li>
              <li>• Community posts and reputation</li>
            </ul>
          </div>
          <div className="flex gap-3">
            <WireButton variant="danger" onClick={handleDeleteAccount}>
              Yes, Delete My Account
            </WireButton>
            <WireButton variant="ghost" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </WireButton>
          </div>
        </div>
      </WireModal>
    </div>
  );
};
