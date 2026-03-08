import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireEmptyState,
  WireListItem,
  WireModal,
  WireInput,
  WireTextarea,
  WireSelect,
} from '../../components/wireframe/WireComponents';
import { Plus, Users, Lock, Search, TrendingUp, MessageSquare, Crown } from 'lucide-react';

export const StudyGroupsScreen: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();
  const isMobile = state.viewMode === 'mobile';
  const [activeTab, setActiveTab] = useState<'joined' | 'discover'>('joined');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Mock data
  const joinedGroups = [
    {
      id: '1',
      name: 'TYT Math Warriors',
      subject: 'Mathematics',
      members: 24,
      posts: 156,
      type: 'public',
      role: 'admin',
    },
    {
      id: '2',
      name: 'Physics Study Crew',
      subject: 'Physics',
      members: 18,
      posts: 89,
      type: 'private',
      role: 'member',
    },
    {
      id: '3',
      name: 'Chemistry Excellence',
      subject: 'Chemistry',
      members: 32,
      posts: 204,
      type: 'public',
      role: 'member',
    },
  ];

  const discoverGroups = [
    { id: '4', name: 'Biology Masterclass', subject: 'Biology', members: 45, posts: 302, type: 'public' },
    { id: '5', name: 'Advanced Math Group', subject: 'Mathematics', members: 28, posts: 178, type: 'private' },
    { id: '6', name: 'Turkish Language Hub', subject: 'Turkish', members: 52, posts: 412, type: 'public' },
  ];

  return (
    <div className={`min-h-screen bg-white ${isMobile ? '' : ''}`}>
      <div className={`${isMobile ? 'p-4' : 'max-w-7xl mx-auto w-full p-8'}`}>
        {/* Title & Actions (Web) */}
        {!isMobile && (
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Study Groups</h1>
              <p className="text-gray-600">Join groups and study together</p>
            </div>
            <WireButton onClick={() => setShowCreateModal(true)}>
              <Plus size={20} className="inline mr-2" />
              Create Group
            </WireButton>
          </div>
        )}

        {/* Tabs */}
        <div className={isMobile ? 'px-4 pt-4' : ''}>
          <div className="flex border-b-2 border-black mb-6">
            <button
              onClick={() => setActiveTab('joined')}
              className={`px-6 py-2 font-medium border-r-2 border-black ${
                activeTab === 'joined' ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              My Groups ({joinedGroups.length})
            </button>
            <button
              onClick={() => setActiveTab('discover')}
              className={`px-6 py-2 font-medium ${
                activeTab === 'discover' ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              Discover
            </button>
          </div>
        </div>

        {/* Mobile: Create Button */}
        {isMobile && (
          <div className="px-4 mb-6">
            <WireButton fullWidth onClick={() => setShowCreateModal(true)}>
              <Plus size={20} className="inline mr-2" />
              Create New Group
            </WireButton>
          </div>
        )}

        {/* Search Bar */}
        <div className={isMobile ? 'px-4 mb-6' : 'mb-6'}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2" size={20} />
            <input
              type="text"
              placeholder="Search groups..."
              className="w-full border-2 border-black pl-10 pr-4 py-2"
            />
          </div>
        </div>

        {/* Joined Groups */}
        {activeTab === 'joined' && (
          <div>
            {joinedGroups.length === 0 ? (
              <WireCard className={isMobile ? 'mx-4' : ''}>
                <WireEmptyState
                  icon={<Users size={48} />}
                  title="No Groups Yet"
                  description="Join or create a study group to collaborate with others"
                  action={
                    <WireButton onClick={() => setActiveTab('discover')}>
                      Discover Groups
                    </WireButton>
                  }
                />
              </WireCard>
            ) : (
              <div className={isMobile ? 'space-y-4 px-4' : 'grid grid-cols-2 gap-6'}>
                {joinedGroups.map((group) => (
                  <WireCard
                    key={group.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => navigate(`/groups/${group.id}`)}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-1">{group.name}</h3>
                        <div className="flex gap-2 mb-2">
                          <WireBadge variant="outline">{group.subject}</WireBadge>
                          {group.type === 'private' && <WireBadge variant="outline">Private</WireBadge>}
                          {group.role === 'admin' && <WireBadge><Crown size={12} className="inline mr-1" />Admin</WireBadge>}
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm border-t-2 border-gray-300 pt-3">
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{group.members} members</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare size={16} />
                        <span>{group.posts} posts</span>
                      </div>
                    </div>
                  </WireCard>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Discover Groups */}
        {activeTab === 'discover' && (
          <div className={isMobile ? 'space-y-4 px-4' : 'grid grid-cols-2 gap-6'}>
            {discoverGroups.map((group) => (
              <WireCard key={group.id}>
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{group.name}</h3>
                    <div className="flex gap-2 mb-2">
                      <WireBadge variant="outline">{group.subject}</WireBadge>
                      {group.type === 'private' && <WireBadge variant="outline"><Lock size={12} className="inline mr-1" />Private</WireBadge>}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between text-sm border-t-2 border-gray-300 pt-3 mb-3">
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{group.members} members</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare size={16} />
                    <span>{group.posts} posts</span>
                  </div>
                </div>
                <WireButton fullWidth variant="secondary">
                  {group.type === 'private' ? 'Request to Join' : 'Join Group'}
                </WireButton>
              </WireCard>
            ))}
          </div>
        )}
      </div>

      {/* Create Group Modal */}
      <WireModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Study Group"
      >
        <div className="space-y-4">
          <WireInput label="Group Name" placeholder="e.g., TYT Math Warriors" required />
          <WireTextarea label="Description" placeholder="Describe your group's focus..." rows={3} />
          <WireSelect
            label="Subject Focus"
            options={[
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Physics', label: 'Physics' },
              { value: 'Chemistry', label: 'Chemistry' },
              { value: 'Biology', label: 'Biology' },
              { value: 'Turkish', label: 'Turkish' },
              { value: 'History', label: 'History' },
            ]}
          />
          <WireSelect
            label="Group Type"
            options={[
              { value: 'public', label: 'Public - Anyone can join' },
              { value: 'private', label: 'Private - Invite only' },
            ]}
          />
          <div className="flex gap-2">
            <WireButton fullWidth onClick={() => setShowCreateModal(false)}>
              <Plus size={20} className="inline mr-2" />
              Create Group
            </WireButton>
            <WireButton variant="ghost" fullWidth onClick={() => setShowCreateModal(false)}>
              Cancel
            </WireButton>
          </div>
        </div>
      </WireModal>
    </div>
  );
};