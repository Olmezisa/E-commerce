import React from 'react';
import { useNavigate, useParams } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireTextarea,
  WireListItem,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft, ThumbsUp, Flag, MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

export const PostDetailScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useApp();

  const post = state.posts.find(p => p.id === id) || {
    id: id || '1',
    title: 'Kimya mol kavramı hakkında sorum var',
    content: 'Mol sayısını hesaplarken kütle/molar kütle formülünü kullanıyoruz ama bazı sorularda neden Avogadro sayısını da kullanmamız gerekiyor? Bu konuda kafam karışık.',
    author: 'student_user',
    authorRole: 'student' as const,
    subject: 'Chemistry',
    replies: 5,
    upvotes: 12,
    date: '2026-03-02',
  };

  const mockAnswers = [
    {
      id: '1',
      author: 'mentor_ayse',
      authorRole: 'mentor' as const,
      content: 'Mol sayısı hesaplarken kullanacağın formül, elindeki veriye göre değişir. Eğer kütle verilmişse n = m/M kullanırsın. Eğer tanecik sayısı verilmişse n = N/Na kullanırsın.',
      upvotes: 8,
      date: '2026-03-02',
    },
    {
      id: '2',
      author: 'student_ahmet',
      authorRole: 'student' as const,
      content: 'Ben de aynı konuda zorlanıyordum. Sorunun ne verdiğine dikkat etmek çok önemli.',
      upvotes: 3,
      date: '2026-03-02',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/community')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Community</span>
        </button>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Post */}
        <WireCard className="mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">{post.author}</span>
                <WireBadge variant="role">{post.authorRole}</WireBadge>
                <span>•</span>
                <span>{post.date}</span>
              </div>
            </div>
            <WireBadge variant="outline">{post.subject}</WireBadge>
          </div>

          <p className="text-gray-800 mb-4">{post.content}</p>

          <div className="flex items-center gap-4 pt-4 border-t-2 border-gray-300">
            <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2">
              <ThumbsUp size={18} />
              <span className="font-medium">{post.upvotes}</span>
            </button>
            <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2">
              <MessageSquare size={18} />
              <span className="font-medium">{post.replies} replies</span>
            </button>
            <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 text-red-600">
              <Flag size={18} />
              <span className="font-medium">Report</span>
            </button>
          </div>
        </WireCard>

        {/* Answers */}
        <WireCard title={`${mockAnswers.length} Answers`} className="mb-6">
          <div>
            {mockAnswers.map((answer) => (
              <div key={answer.id} className="border-b-2 border-gray-300 pb-4 mb-4 last:border-b-0 last:pb-0 last:mb-0">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-medium">{answer.author}</span>
                  <WireBadge variant="role">{answer.authorRole}</WireBadge>
                  <span className="text-sm text-gray-600">• {answer.date}</span>
                </div>
                <p className="text-gray-800 mb-3">{answer.content}</p>
                <button className="flex items-center gap-2 hover:bg-gray-100 px-3 py-1">
                  <ThumbsUp size={16} />
                  <span className="text-sm font-medium">{answer.upvotes}</span>
                </button>
              </div>
            ))}
          </div>
        </WireCard>

        {/* Answer Form */}
        <WireCard title="Your Answer">
          <WireTextarea
            placeholder="Share your knowledge..."
            rows={6}
          />
          <WireButton className="mt-3" onClick={() => toast.success('Answer posted! +8 points earned')}>
            <MessageSquare size={20} className="inline mr-2" />
            Post Answer (+8 pts)
          </WireButton>
        </WireCard>
      </div>
    </div>
  );
};
