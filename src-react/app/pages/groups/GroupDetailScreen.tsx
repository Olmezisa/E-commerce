import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireListItem,
  WireTabs,
  WireEmptyState,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, Users, Crown, MessageSquare, Trophy, Settings, UserPlus } from 'lucide-react';
import { WebHeader } from '../../components/layout/WebHeader';

export const GroupDetailScreen: React.FC = () => {
  const { id } = useParams();
  const { state } = useApp();
  const navigate = useNavigate();
  const isMobile = state.viewMode === 'mobile';

  // Mock data
  const group = {
    id: '1',
    name: 'TYT Math Warriors',
    subject: 'Mathematics',
    description: 'A focused group for TYT mathematics preparation. We share questions, discuss solutions, and motivate each other.',
    members: 24,
    posts: 156,
    type: 'public',
    role: 'admin', // or 'member'
  };

  const members = [
    { id: '1', username: 'demo_user', role: 'admin', points: 450, joinedDate: '2026-01-15' },
    { id: '2', username: 'math_lover', role: 'member', points: 380, joinedDate: '2026-01-20' },
    { id: '3', username: 'study_buddy', role: 'member', points: 320, joinedDate: '2026-02-01' },
    { id: '4', username: 'quick_learner', role: 'member', points: 290, joinedDate: '2026-02-10' },
  ];

  const groupPosts = [
    {
      id: '1',
      title: 'Logarithm practice question help',
      author: 'demo_user',
      replies: 8,
      upvotes: 12,
      date: '2026-03-02',
    },
    {
      id: '2',
      title: 'Best resources for trigonometry?',
      author: 'math_lover',
      replies: 5,
      upvotes: 9,
      date: '2026-03-01',
    },
  ];

  const leaderboard = [
    { rank: 1, username: 'demo_user', points: 450, badge: '🥇' },
    { rank: 2, username: 'math_lover', points: 380, badge: '🥈' },
    { rank: 3, username: 'study_buddy', points: 320, badge: '🥉' },
    { rank: 4, username: 'quick_learner', points: 290, badge: '' },
  ];

  const tabs = [
    {
      label: 'Posts',
      content: (
        <div>
          {groupPosts.length === 0 ? (
            <WireEmptyState
              icon={<MessageSquare size={48} />}
              title="No Posts Yet"
              description="Start the conversation by creating the first post"
              action={<WireButton onClick={() => navigate('/community/create')}>Create Post</WireButton>}
            />
          ) : (
            <div className="space-y-2">
              {groupPosts.map((post) => (
                <WireListItem
                  key={post.id}
                  title={post.title}
                  subtitle={`by ${post.author} • ${post.date}`}
                  rightElement={
                    <div className="text-sm text-right">
                      <div>↑ {post.upvotes}</div>
                      <div>💬 {post.replies}</div>
                    </div>
                  }
                  onClick={() => navigate(`/community/post/${post.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      ),
    },
    {
      label: 'Members',
      content: (
        <div className="space-y-2">
          {members.map((member) => (
            <WireListItem
              key={member.id}
              title={member.username}
              subtitle={`${member.points} points • Joined ${member.joinedDate}`}
              badge={
                member.role === 'admin' ? (
                  <WireBadge>
                    <Crown size={12} className="inline mr-1" />
                    Admin
                  </WireBadge>
                ) : null
              }
            />
          ))}
        </div>
      ),
    },
    {
      label: 'Leaderboard',
      content: (
        <WireCard>
          <div className="space-y-2">
            {leaderboard.map((entry) => (
              <div
                key={entry.rank}
                className="flex justify-between items-center border-b-2 border-gray-300 pb-2 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold w-8">{entry.badge || entry.rank}</span>
                  <span className="font-bold">{entry.username}</span>
                </div>
                <div className="font-bold">{entry.points} pts</div>
              </div>
            ))}
          </div>
        </WireCard>
      ),
    },
  ];

  return (
    <div className={`min-h-screen bg-white ${isMobile ? '' : 'flex flex-col'}`}>
      {!isMobile && <WebHeader />}

      <div className={`${isMobile ? 'p-4' : 'flex-1 max-w-7xl mx-auto w-full p-8'}`}>
        {/* Web: Back Button */}
        {!isMobile && (
          <WireButton variant="ghost" onClick={() => navigate('/groups')} className="mb-4">
            <ArrowLeft size={20} className="inline mr-2" />
            Back to Groups
          </WireButton>
        )}

        {/* Group Info Card */}
        <WireCard className={isMobile ? 'm-4 mb-6' : 'mb-6'}>
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{group.name}</h2>
              <div className="flex gap-2 mb-3">
                <WireBadge variant="outline">{group.subject}</WireBadge>
                <WireBadge variant="outline">{group.type === 'public' ? 'Public' : 'Private'}</WireBadge>
              </div>
              <p className="text-gray-600 mb-4">{group.description}</p>
            </div>
          </div>
          
          <div className="flex justify-between items-center border-t-2 border-gray-300 pt-4">
            <div className="flex gap-6 text-sm">
              <div className="flex items-center gap-1">
                <Users size={16} />
                <span>{group.members} members</span>
              </div>
              <div className="flex items-center gap-1">
                <MessageSquare size={16} />
                <span>{group.posts} posts</span>
              </div>
            </div>
            
            {group.role === 'admin' && (
              <WireButton size="sm" variant="secondary">
                <Settings size={16} className="inline mr-2" />
                Manage
              </WireButton>
            )}
          </div>
        </WireCard>

        {/* Action Buttons */}
        <div className={`flex gap-3 ${isMobile ? 'px-4 mb-6' : 'mb-6'}`}>
          <WireButton fullWidth onClick={() => navigate('/community/create')}>
            <MessageSquare size={20} className="inline mr-2" />
            New Post
          </WireButton>
          {group.role === 'admin' && (
            <WireButton fullWidth variant="secondary">
              <UserPlus size={20} className="inline mr-2" />
              Invite
            </WireButton>
          )}
        </div>

        {/* Tabs */}
        <div className={isMobile ? 'px-4' : ''}>
          <WireTabs tabs={tabs} />
        </div>
      </div>
    </div>
  );
};