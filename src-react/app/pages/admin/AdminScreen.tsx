import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireListItem,
  WireEmptyState,
  WireChartPlaceholder,
  WireModal,
  WireInput,
  WireSelect,
  WireTable,
  WireTabs,
} from '../../components/wireframe/WireComponents';
import { UserCog, Shield, Ban, Search, Settings, Flag, Coins, TrendingUp, Users, AlertTriangle, Activity } from 'lucide-react';
import { WebHeader } from '../../components/layout/WebHeader';

export const AdminScreen: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();
  const isMobile = state.viewMode === 'mobile';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [newRole, setNewRole] = useState('student');
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const mockUsers = [
    { id: '1', username: 'ahmet_yks2026', email: 'ahmet@example.com', role: 'student', status: 'active', points: 1250, joinDate: '2026-01-10' },
    { id: '2', username: 'zeynep_study', email: 'zeynep@example.com', role: 'student', status: 'active', points: 1180, joinDate: '2026-01-15' },
    { id: '3', username: 'moderator_can', email: 'can@example.com', role: 'moderator', status: 'active', points: 500, joinDate: '2026-01-20' },
    { id: '4', username: 'mentor_ayse', email: 'ayse@example.com', role: 'mentor', status: 'active', points: 800, joinDate: '2026-02-01' },
    { id: '5', username: 'demo_user', email: 'demo@example.com', role: 'student', status: 'active', points: 450, joinDate: '2026-02-10' },
    { id: '6', username: 'banned_user', email: 'banned@example.com', role: 'student', status: 'banned', points: 50, joinDate: '2026-01-05' },
  ];

  const actionLogs = [
    { date: '2026-03-03 14:22', action: 'Role Change', user: 'moderator_can', details: 'student → moderator', performedBy: 'admin' },
    { date: '2026-03-03 10:15', action: 'User Ban', user: 'banned_user', details: 'Spam violation', performedBy: 'admin' },
    { date: '2026-03-02 16:30', action: 'Role Change', user: 'mentor_ayse', details: 'student → mentor', performedBy: 'admin' },
    { date: '2026-03-01 09:45', action: 'Content Removal', user: 'flagged_post_123', details: 'Inappropriate content', performedBy: 'admin' },
  ];

  const flaggedPosts = [
    { id: '1', title: 'Suspicious question post', author: 'user_xyz', reports: 5, date: '2026-03-03', reason: 'Spam' },
    { id: '2', title: 'Inappropriate comment', author: 'another_user', reports: 3, date: '2026-03-02', reason: 'Harassment' },
    { id: '3', title: 'Misleading answer', author: 'fake_mentor', reports: 7, date: '2026-03-01', reason: 'Misinformation' },
  ];

  const systemStats = {
    totalUsers: 1248,
    activeToday: 342,
    newThisWeek: 87,
    bannedUsers: 12,
    totalPosts: 4521,
    flaggedContent: 15,
    avgResponseTime: '2.3h',
    systemUptime: '99.8%',
  };

  const tabs = [
    {
      label: 'Dashboard',
      content: (
        <div className="space-y-6">
          {/* System Stats */}
          <div className={`grid ${isMobile ? 'grid-cols-2' : 'grid-cols-4'} gap-4`}>
            <WireCard>
              <div className="flex items-center gap-3">
                <Users size={32} />
                <div>
                  <div className="text-2xl font-bold">{systemStats.totalUsers}</div>
                  <div className="text-sm text-gray-600">Total Users</div>
                </div>
              </div>
            </WireCard>
            <WireCard>
              <div className="flex items-center gap-3">
                <Activity size={32} />
                <div>
                  <div className="text-2xl font-bold">{systemStats.activeToday}</div>
                  <div className="text-sm text-gray-600">Active Today</div>
                </div>
              </div>
            </WireCard>
            <WireCard>
              <div className="flex items-center gap-3">
                <TrendingUp size={32} />
                <div>
                  <div className="text-2xl font-bold">{systemStats.newThisWeek}</div>
                  <div className="text-sm text-gray-600">New This Week</div>
                </div>
              </div>
            </WireCard>
            <WireCard>
              <div className="flex items-center gap-3">
                <AlertTriangle size={32} className="text-red-600" />
                <div>
                  <div className="text-2xl font-bold">{systemStats.flaggedContent}</div>
                  <div className="text-sm text-gray-600">Flagged Items</div>
                </div>
              </div>
            </WireCard>
          </div>

          {/* Charts */}
          <div className={isMobile ? 'space-y-6' : 'grid grid-cols-2 gap-6'}>
            <WireCard title="User Growth">
              <WireChartPlaceholder type="line" height="h-48" />
              <p className="text-sm text-gray-600 mt-2">Monthly user registrations</p>
            </WireCard>
            <WireCard title="Daily Active Users">
              <WireChartPlaceholder type="bar" height="h-48" />
              <p className="text-sm text-gray-600 mt-2">Last 7 days activity</p>
            </WireCard>
          </div>

          {/* System Health */}
          <WireCard title="System Health">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-bold">System Uptime</span>
                <WireBadge>{systemStats.systemUptime}</WireBadge>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold">Avg Response Time</span>
                <WireBadge variant="outline">{systemStats.avgResponseTime}</WireBadge>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold">Total Posts</span>
                <span className="font-bold">{systemStats.totalPosts}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold">Banned Users</span>
                <span className="font-bold text-red-600">{systemStats.bannedUsers}</span>
              </div>
            </div>
          </WireCard>
        </div>
      ),
    },
    {
      label: 'Users',
      content: (
        <div className="space-y-6">
          {/* Search */}
          <WireCard>
            <div className="relative">
              <Search size={20} className="absolute left-3 top-3 text-gray-600" />
              <input
                type="text"
                placeholder="Search users by username or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-black"
              />
            </div>
          </WireCard>

          {/* User List */}
          <WireCard title="User Management">
            {isMobile ? (
              <div className="space-y-2">
                {mockUsers.map((user) => (
                  <div key={user.id} className="border-b-2 border-gray-300 pb-3 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold">{user.username}</h4>
                        <p className="text-sm text-gray-600">{user.email}</p>
                      </div>
                      <WireBadge variant={user.status === 'banned' ? 'danger' : 'default'}>
                        {user.role}
                      </WireBadge>
                    </div>
                    <div className="flex gap-2 text-xs text-gray-600 mb-2">
                      <span>{user.points} pts</span>
                      <span>•</span>
                      <span>Joined {user.joinDate}</span>
                    </div>
                    <div className="flex gap-2">
                      <WireButton size="sm" variant="secondary" onClick={() => { setSelectedUser(user.id); setShowRoleModal(true); }}>
                        Change Role
                      </WireButton>
                      {user.status !== 'banned' && (
                        <WireButton size="sm" variant="danger">
                          Suspend
                        </WireButton>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <WireTable
                headers={['Username', 'Email', 'Role', 'Points', 'Status', 'Joined', 'Actions']}
                rows={mockUsers.map((user) => [
                  user.username,
                  user.email,
                  user.role.toUpperCase(),
                  user.points.toString(),
                  user.status.toUpperCase(),
                  user.joinDate,
                  '→',
                ])}
              />
            )}
          </WireCard>
        </div>
      ),
    },
    {
      label: 'Activity Logs',
      content: (
        <WireCard title="Admin Action Logs">
          <div className="space-y-2">
            {actionLogs.map((log, index) => (
              <div key={index} className="border-b-2 border-gray-300 pb-3 last:border-b-0">
                <div className="flex justify-between items-start mb-1">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <WireBadge variant="outline">{log.action}</WireBadge>
                      <span className="font-bold text-sm">{log.user}</span>
                    </div>
                    <p className="text-sm text-gray-600">{log.details}</p>
                  </div>
                  <span className="text-xs text-gray-600">{log.date}</span>
                </div>
                <p className="text-xs text-gray-500">By: {log.performedBy}</p>
              </div>
            ))}
          </div>
        </WireCard>
      ),
    },
    {
      label: 'Moderation',
      content: (
        <div className="space-y-6">
          <WireCard title="Flagged Content">
            {flaggedPosts.length === 0 ? (
              <div className="text-center py-8 text-gray-600">
                <Flag size={48} className="mx-auto mb-2" />
                <p>No flagged content to review</p>
              </div>
            ) : (
              <div className="space-y-2">
                {flaggedPosts.map((post) => (
                  <div key={post.id} className="border-b-2 border-gray-300 pb-3 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h4 className="font-bold">{post.title}</h4>
                        <p className="text-sm text-gray-600">by {post.author} • {post.date}</p>
                      </div>
                      <WireBadge variant="danger">{post.reports} reports</WireBadge>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <WireBadge variant="outline">{post.reason}</WireBadge>
                    </div>
                    <div className="flex gap-2">
                      <WireButton size="sm" variant="secondary" onClick={() => navigate(`/community/post/${post.id}`)}>
                        Review
                      </WireButton>
                      <WireButton size="sm" variant="danger">
                        Remove
                      </WireButton>
                      <WireButton size="sm" variant="ghost">
                        Dismiss
                      </WireButton>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </WireCard>

          <WireButton fullWidth variant="secondary" onClick={() => navigate('/moderation')}>
            <Shield size={20} className="inline mr-2" />
            Go to Full Moderation Panel
          </WireButton>
        </div>
      ),
    },
    {
      label: 'Settings',
      content: (
        <div className="space-y-6">
          {/* Point Economy */}
          <WireCard title="Point Economy Settings">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div>
                  <h4 className="font-bold">Post Question Cost</h4>
                  <p className="text-sm text-gray-600">Points required to create a post</p>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" defaultValue="10" className="w-20 border-2 border-black px-2 py-1 text-center" />
                  <span className="text-sm">points</span>
                </div>
              </div>
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div>
                  <h4 className="font-bold">Answer Reward</h4>
                  <p className="text-sm text-gray-600">Points earned for helpful answers</p>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" defaultValue="5" className="w-20 border-2 border-black px-2 py-1 text-center" />
                  <span className="text-sm">points</span>
                </div>
              </div>
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div>
                  <h4 className="font-bold">Daily Login Bonus</h4>
                  <p className="text-sm text-gray-600">Points for daily streak</p>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" defaultValue="3" className="w-20 border-2 border-black px-2 py-1 text-center" />
                  <span className="text-sm">points</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold">Study Session Points</h4>
                  <p className="text-sm text-gray-600">Points per completed session</p>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" defaultValue="2" className="w-20 border-2 border-black px-2 py-1 text-center" />
                  <span className="text-sm">points</span>
                </div>
              </div>
              <WireButton fullWidth>
                <Settings size={20} className="inline mr-2" />
                Save Point Settings
              </WireButton>
            </div>
          </WireCard>

          {/* System Limits */}
          <WireCard title="System Limits">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div>
                  <h4 className="font-bold">Max Posts Per Day</h4>
                  <p className="text-sm text-gray-600">Limit user posts per day</p>
                </div>
                <input type="number" defaultValue="10" className="w-20 border-2 border-black px-2 py-1 text-center" />
              </div>
              <div className="flex justify-between items-center border-b border-gray-300 pb-3">
                <div>
                  <h4 className="font-bold">Max File Upload Size</h4>
                  <p className="text-sm text-gray-600">In megabytes (MB)</p>
                </div>
                <input type="number" defaultValue="5" className="w-20 border-2 border-black px-2 py-1 text-center" />
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold">Session Timeout</h4>
                  <p className="text-sm text-gray-600">In minutes</p>
                </div>
                <input type="number" defaultValue="60" className="w-20 border-2 border-black px-2 py-1 text-center" />
              </div>
              <WireButton fullWidth>
                <Settings size={20} className="inline mr-2" />
                Save Limit Settings
              </WireButton>
            </div>
          </WireCard>

          {/* Maintenance Mode */}
          <WireCard title="Maintenance Mode">
            <div className="space-y-4">
              <p className="text-sm text-gray-600">Enable maintenance mode to prevent user access during updates</p>
              <div className="flex items-center justify-between">
                <span className="font-bold">Maintenance Mode</span>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-6 h-6 border-2 border-black" />
                  <span className="text-sm">Enable</span>
                </label>
              </div>
              <WireButton fullWidth variant="danger">
                Activate Maintenance Mode
              </WireButton>
            </div>
          </WireCard>
        </div>
      ),
    },
  ];

  return (
    <div className={`min-h-screen bg-white ${isMobile ? '' : ''}`}>
      <div className={`${isMobile ? 'p-4' : 'max-w-7xl mx-auto w-full p-8'}`}>
        {/* Title & Banner (Web) */}
        {!isMobile && (
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
            <WireCard className="bg-gray-50">
              <div className="flex items-center gap-3">
                <Shield size={24} />
                <div>
                  <p className="font-bold">Administrator Access</p>
                  <p className="text-sm text-gray-600">Full system access and user management</p>
                </div>
              </div>
            </WireCard>
          </div>
        )}

        {/* Mobile: Banner */}
        {isMobile && (
          <WireCard className="m-4 mb-6 bg-gray-50">
            <div className="flex items-center gap-3">
              <Shield size={20} />
              <div>
                <p className="font-bold text-sm">Admin Access</p>
                <p className="text-xs text-gray-600">System management</p>
              </div>
            </div>
          </WireCard>
        )}

        {/* Tabs */}
        <div className={isMobile ? 'px-4' : ''}>
          <WireTabs tabs={tabs} />
        </div>
      </div>

      {/* Change Role Modal */}
      <WireModal isOpen={showRoleModal} onClose={() => setShowRoleModal(false)} title="Change User Role">
        <div className="space-y-4">
          <WireSelect
            label="New Role"
            value={newRole}
            onChange={setNewRole}
            options={[
              { value: 'student', label: 'Student' },
              { value: 'moderator', label: 'Moderator' },
              { value: 'mentor', label: 'Mentor' },
              { value: 'admin', label: 'Admin' },
            ]}
          />
          <div className="flex gap-2">
            <WireButton fullWidth onClick={() => { setShowRoleModal(false); }}>
              Update Role
            </WireButton>
            <WireButton variant="ghost" fullWidth onClick={() => setShowRoleModal(false)}>
              Cancel
            </WireButton>
          </div>
        </div>
      </WireModal>
    </div>
  );
};