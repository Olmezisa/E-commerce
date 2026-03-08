import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireInput,
  WireListItem,
  WireEmptyState,
} from '../../components/wireframe/WireComponents';
import { Plus, Search, TrendingUp, MessageSquare } from 'lucide-react';

export const CommunityScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['All', 'Mathematics', 'Chemistry', 'Physics', 'Biology', 'Turkish', 'General'];

  const posts = state.posts.length > 0 ? state.posts : [];

  const canAffordPost = (state.user?.points || 0) >= 10;

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Community Forum</h1>
        <WireButton
          onClick={() => navigate('/community/create')}
          disabled={!canAffordPost}
        >
          <Plus size={20} className="inline mr-2" />
          Create Post {!canAffordPost && '(10 pts)'}
        </WireButton>
      </div>

      {!canAffordPost && (
        <div className="mb-6 p-4 border-2 border-red-600 bg-red-50">
          <p className="font-medium">Insufficient Points</p>
          <p className="text-sm">You need at least 10 points to create a post. Current: {state.user?.points || 0} points</p>
        </div>
      )}

      {/* Search Bar */}
      <WireCard className="mb-6">
        <div className="relative">
          <Search size={20} className="absolute left-3 top-3 text-gray-600" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border-2 border-black"
          />
        </div>
      </WireCard>

      {/* Categories */}
      <WireCard title="Categories" className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <WireButton
              key={cat}
              size="sm"
              variant={selectedCategory === cat.toLowerCase() ? 'primary' : 'ghost'}
              onClick={() => setSelectedCategory(cat.toLowerCase())}
            >
              {cat}
            </WireButton>
          ))}
        </div>
      </WireCard>

      {/* Trending Posts Section */}
      <WireCard title="Trending This Week" className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp size={20} />
          <span className="font-medium">Most Active Discussions</span>
        </div>
        <div className="space-y-2">
          <div className="p-3 border-2 border-black hover:bg-gray-50 cursor-pointer">
            <p className="font-bold mb-1">Kimya sınavlarında sık yapılan hatalar</p>
            <p className="text-sm text-gray-600">45 replies • 120 upvotes</p>
          </div>
          <div className="p-3 border-2 border-gray-300 hover:bg-gray-50 cursor-pointer">
            <p className="font-bold mb-1">Matematik çalışma taktikleri</p>
            <p className="text-sm text-gray-600">38 replies • 98 upvotes</p>
          </div>
        </div>
      </WireCard>

      {/* Posts List */}
      <WireCard title="Recent Questions">
        {posts.length === 0 ? (
          <WireEmptyState
            icon={<MessageSquare size={48} />}
            title="No posts yet"
            description="Be the first to ask a question or start a discussion"
            action={
              <WireButton onClick={() => navigate('/community/create')} disabled={!canAffordPost}>
                Create First Post
              </WireButton>
            }
          />
        ) : (
          <div>
            {posts.map((post) => (
              <WireListItem
                key={post.id}
                title={post.title}
                subtitle={`${post.author} • ${post.date}`}
                badge={
                  <div className="flex items-center gap-2">
                    <WireBadge variant="outline">{post.subject}</WireBadge>
                    <WireBadge variant="role">{post.authorRole}</WireBadge>
                  </div>
                }
                onClick={() => navigate(`/community/post/${post.id}`)}
                rightElement={
                  <div className="text-right text-sm text-gray-600">
                    <p>{post.replies} replies</p>
                    <p>{post.upvotes} upvotes</p>
                  </div>
                }
              />
            ))}
          </div>
        )}
      </WireCard>
    </div>
  );
};
