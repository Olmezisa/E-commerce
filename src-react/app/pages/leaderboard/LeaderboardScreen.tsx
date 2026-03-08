import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireBadge,
  WireTabs,
} from '../../components/wireframe/WireComponents';
import { Trophy, Medal, Award, TrendingUp } from 'lucide-react';

export const LeaderboardScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();

  const mockLeaderboard = [
    { rank: 1, username: 'ahmet_yks2026', points: 1250, weeklyGain: 180, badge: 'Champion' },
    { rank: 2, username: 'zeynep_study', points: 1180, weeklyGain: 150, badge: 'Expert' },
    { rank: 3, username: 'mehmet_prep', points: 1050, weeklyGain: 120, badge: 'Expert' },
    { rank: 4, username: 'ayse_learn', points: 980, weeklyGain: 110 },
    { rank: 5, username: 'can_student', points: 850, weeklyGain: 95 },
    { rank: 6, username: 'elif_study', points: 720, weeklyGain: 88 },
    { rank: 7, username: 'demo_user', points: 450, weeklyGain: 65, isCurrentUser: true },
    { rank: 8, username: 'ali_yks', points: 380, weeklyGain: 50 },
  ];

  const currentUserRank = mockLeaderboard.find(u => u.isCurrentUser);

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Leaderboard</h1>

      {/* Current User Position */}
      {currentUserRank && (
        <WireCard className="mb-6 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 border-2 border-black rounded-full flex items-center justify-center font-bold text-lg">
                #{currentUserRank.rank}
              </div>
              <div>
                <p className="font-bold">{currentUserRank.username} (You)</p>
                <p className="text-sm text-gray-600">+{currentUserRank.weeklyGain} this week</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{currentUserRank.points}</p>
              <p className="text-sm text-gray-600">points</p>
            </div>
          </div>
        </WireCard>
      )}

      {/* Leaderboard Tabs */}
      <WireTabs
        tabs={[
          {
            label: 'Global',
            content: (
              <WireCard>
                <div className="space-y-2">
                  {mockLeaderboard.map((user) => {
                    const isTop3 = user.rank <= 3;
                    const isCurrentUser = user.isCurrentUser;
                    
                    return (
                      <div
                        key={user.rank}
                        className={`flex items-center justify-between p-4 border-2 ${
                          isCurrentUser
                            ? 'border-black bg-gray-50'
                            : isTop3
                            ? 'border-black'
                            : 'border-gray-300'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 border-2 rounded-full flex items-center justify-center font-bold ${
                              isTop3 ? 'border-black' : 'border-gray-400'
                            }`}
                          >
                            {user.rank === 1 && <Trophy size={20} />}
                            {user.rank === 2 && <Medal size={20} />}
                            {user.rank === 3 && <Award size={20} />}
                            {user.rank > 3 && user.rank}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold">
                                {user.username}
                                {isCurrentUser && ' (You)'}
                              </p>
                              {user.badge && <WireBadge variant="outline">{user.badge}</WireBadge>}
                            </div>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <TrendingUp size={14} />
                              <span>+{user.weeklyGain} this week</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold">{user.points}</p>
                          <p className="text-sm text-gray-600">points</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </WireCard>
            ),
          },
          {
            label: 'Friends',
            content: (
              <WireCard>
                <div className="py-12 text-center text-gray-600">
                  <Users className="mx-auto mb-4" size={48} />
                  <p className="font-medium">Friends Leaderboard</p>
                  <p className="text-sm mt-2">Add friends to see their rankings</p>
                </div>
              </WireCard>
            ),
          },
        ]}
      />

      {/* Points Overview */}
      <WireCard title="How to Earn Points" className="mt-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border-2 border-gray-300">
            <span>Complete Study Session</span>
            <span className="font-bold">+5 pts</span>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-gray-300">
            <span>Enter Mock Exam</span>
            <span className="font-bold">+10 pts</span>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-gray-300">
            <span>Add Mistake & Review</span>
            <span className="font-bold">+3 pts</span>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-gray-300">
            <span>Answer Forum Question</span>
            <span className="font-bold">+8 pts</span>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-gray-300">
            <span>7-Day Study Streak</span>
            <span className="font-bold">+50 pts</span>
          </div>
        </div>
      </WireCard>
    </div>
  );
};

const Users = ({ className, size }: { className?: string; size?: number }) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
