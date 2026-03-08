import React from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireChartPlaceholder,
  WireEmptyState,
  WireListItem,
} from '../../components/wireframe/WireComponents';
import { Plus, BookOpen, FileText, AlertCircle, MessageSquare, Flame, Target, TrendingUp, Calendar, Users, Clock, Award, CheckCircle2, Star, Zap, BarChart3, Brain, Lightbulb } from 'lucide-react';

export const DashboardScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Analytics Overview */}
      <WireCard title="Analytics Overview" className="mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Study Analytics */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 size={20} />
              <h3 className="font-bold">Study Progress</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>This Week</span>
                <span className="font-bold">18.5h</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Last Week</span>
                <span className="text-gray-600">15.2h</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp size={16} className="text-green-600" />
                <span className="text-sm text-green-600 font-bold">+21% improvement</span>
              </div>
            </div>
          </div>

          {/* Exam Analytics */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText size={20} />
              <h3 className="font-bold">Exam Performance</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Average Net</span>
                <span className="font-bold">445.8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Total Exams</span>
                <span className="text-gray-600">12</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp size={16} className="text-green-600" />
                <span className="text-sm text-green-600 font-bold">Improving trend</span>
              </div>
            </div>
          </div>

          {/* Mistake Analytics */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Brain size={20} />
              <h3 className="font-bold">Learning Insights</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Total Mistakes</span>
                <span className="font-bold">127</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Reviewed</span>
                <span className="text-gray-600">98 (77%)</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Lightbulb size={16} className="text-orange-600" />
                <span className="text-sm text-orange-600 font-bold">5 need review</span>
              </div>
            </div>
          </div>
        </div>
        <WireButton fullWidth variant="ghost" className="mt-4" onClick={() => navigate('/study')}>
          View Detailed Analytics
        </WireButton>
      </WireCard>

      {/* Leaderboard Section */}
      <WireCard title="Top Performers This Week" className="mb-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 border-2 border-black bg-yellow-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-black rounded-full flex items-center justify-center font-bold text-lg bg-yellow-400">
                🥇
              </div>
              <div>
                <p className="font-bold">ahmet_yks2026</p>
                <p className="text-sm text-gray-600">1,250 points • 25h study time</p>
              </div>
            </div>
            <div className="text-right">
              <TrendingUp size={20} className="text-green-600 inline" />
              <p className="text-xs text-green-600 font-bold">+120 pts</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-gray-300 bg-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-gray-400 rounded-full flex items-center justify-center font-bold text-lg bg-gray-300">
                🥈
              </div>
              <div>
                <p className="font-bold">zeynep_study</p>
                <p className="text-sm text-gray-600">1,180 points • 22h study time</p>
              </div>
            </div>
            <div className="text-right">
              <TrendingUp size={20} className="text-green-600 inline" />
              <p className="text-xs text-green-600 font-bold">+95 pts</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-gray-300">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-gray-400 rounded-full flex items-center justify-center font-bold text-lg bg-orange-200">
                🥉
              </div>
              <div>
                <p className="font-bold">mehmet_prep</p>
                <p className="text-sm text-gray-600">1,050 points • 20h study time</p>
              </div>
            </div>
            <div className="text-right">
              <TrendingUp size={20} className="text-green-600 inline" />
              <p className="text-xs text-green-600 font-bold">+80 pts</p>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 border-2 border-gray-200 bg-blue-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border-2 border-blue-500 rounded-full flex items-center justify-center font-bold text-lg bg-blue-100">
                12
              </div>
              <div>
                <p className="font-bold">You ({state.user?.username || 'demo_user'})</p>
                <p className="text-sm text-gray-600">{state.user?.points || 0} points • 18h study time</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-600">Your rank</p>
            </div>
          </div>
        </div>
        <WireButton fullWidth variant="ghost" className="mt-3" onClick={() => navigate('/leaderboard')}>
          View Full Leaderboard
        </WireButton>
      </WireCard>

      {/* Trending Community Posts */}
      <WireCard title="Trending This Week in Community" className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={20} />
          <span className="font-medium">Most Active Discussions</span>
        </div>
        <div className="space-y-3">
          <div 
            className="p-3 border-2 border-black hover:bg-gray-50 cursor-pointer"
            onClick={() => navigate('/community')}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <p className="font-bold mb-1">Kimya sınavlarında sık yapılan hatalar</p>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <WireBadge variant="outline" className="text-xs">Chemistry</WireBadge>
                  <span>by ahmet_yks2026</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>45 replies</span>
              <span>•</span>
              <span>120 upvotes</span>
              <span>•</span>
              <span>2 days ago</span>
            </div>
          </div>
          <div 
            className="p-3 border-2 border-gray-300 hover:bg-gray-50 cursor-pointer"
            onClick={() => navigate('/community')}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <p className="font-bold mb-1">Matematik çalışma taktikleri</p>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <WireBadge variant="outline" className="text-xs">Mathematics</WireBadge>
                  <span>by zeynep_study</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>38 replies</span>
              <span>•</span>
              <span>98 upvotes</span>
              <span>•</span>
              <span>3 days ago</span>
            </div>
          </div>
          <div 
            className="p-3 border-2 border-gray-300 hover:bg-gray-50 cursor-pointer"
            onClick={() => navigate('/community')}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <p className="font-bold mb-1">Fizik konu anlatımı kaynakları</p>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <WireBadge variant="outline" className="text-xs">Physics</WireBadge>
                  <span>by mehmet_prep</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>32 replies</span>
              <span>•</span>
              <span>85 upvotes</span>
              <span>•</span>
              <span>4 days ago</span>
            </div>
          </div>
        </div>
        <WireButton fullWidth variant="ghost" className="mt-3" onClick={() => navigate('/community')}>
          View Community Forum
        </WireButton>
      </WireCard>
    </div>
  );
};