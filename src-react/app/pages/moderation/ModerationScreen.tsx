import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireListItem,
  WireSelect,
  WireModal,
  WireTextarea,
} from '../../components/wireframe/WireComponents';
import { Shield, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

interface Report {
  id: string;
  postId: string;
  postTitle: string;
  reportedBy: string;
  reportedUser: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved';
  date: string;
}

export const ModerationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useApp();

  const [filterStatus, setFilterStatus] = useState('pending');
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [actionNote, setActionNote] = useState('');

  const mockReports: Report[] = [
    {
      id: '1',
      postId: 'post_1',
      postTitle: 'Inappropriate content in chemistry question',
      reportedBy: 'student_a',
      reportedUser: 'student_b',
      reason: 'Spam/Inappropriate',
      status: 'pending',
      date: '2026-03-03',
    },
    {
      id: '2',
      postId: 'post_2',
      postTitle: 'Off-topic discussion',
      reportedBy: 'student_c',
      reportedUser: 'student_d',
      reason: 'Off-topic',
      status: 'pending',
      date: '2026-03-02',
    },
    {
      id: '3',
      postId: 'post_3',
      postTitle: 'Misleading answer provided',
      reportedBy: 'student_e',
      reportedUser: 'student_f',
      reason: 'Misinformation',
      status: 'reviewed',
      date: '2026-03-01',
    },
  ];

  const filteredReports = mockReports.filter(r => 
    filterStatus === 'all' ? true : r.status === filterStatus
  );

  const handleOpenReport = (report: Report) => {
    setSelectedReport(report);
    setModalOpen(true);
  };

  const handleHidePost = () => {
    toast.success('Post hidden successfully');
    setModalOpen(false);
    setSelectedReport(null);
  };

  const handleUnhidePost = () => {
    toast.success('Post unhidden successfully');
    setModalOpen(false);
    setSelectedReport(null);
  };

  const handleWarnUser = () => {
    toast.success('Warning sent to user');
    setModalOpen(false);
    setSelectedReport(null);
  };

  const handleResolve = () => {
    toast.success('Report marked as resolved');
    setModalOpen(false);
    setSelectedReport(null);
  };

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Moderation</h1>

      {/* Moderator Info Banner */}
      <WireCard className="mb-6 bg-gray-50">
        <div className="flex items-center gap-3">
          <Shield size={24} />
          <div>
            <p className="font-bold">Moderator Access</p>
            <p className="text-sm text-gray-600">Review and manage reported content</p>
          </div>
        </div>
      </WireCard>

      {/* Stats */}
      <WireCard className="mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Pending Reports</p>
            <p className="text-2xl font-bold">{mockReports.filter(r => r.status === 'pending').length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Reviewed</p>
            <p className="text-2xl font-bold">{mockReports.filter(r => r.status === 'reviewed').length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">Resolved</p>
            <p className="text-2xl font-bold">{mockReports.filter(r => r.status === 'resolved').length}</p>
          </div>
          <div className="border-2 border-black p-3">
            <p className="text-sm text-gray-600 mb-1">This Week</p>
            <p className="text-2xl font-bold">8</p>
          </div>
        </div>
      </WireCard>

      {/* Filter */}
      <WireCard className="mb-6">
        <WireSelect
          label="Filter by Status"
          value={filterStatus}
          onChange={setFilterStatus}
          options={[
            { value: 'all', label: 'All Reports' },
            { value: 'pending', label: 'Pending' },
            { value: 'reviewed', label: 'Reviewed' },
            { value: 'resolved', label: 'Resolved' },
          ]}
        />
      </WireCard>

      {/* Report Queue */}
      <WireCard title="Report Queue">
        {filteredReports.length === 0 ? (
          <div className="text-center py-8 text-gray-600">
            <p>No reports found with status: {filterStatus}</p>
          </div>
        ) : (
          <div>
            {filteredReports.map((report) => (
              <WireListItem
                key={report.id}
                title={report.postTitle}
                subtitle={`Reported by ${report.reportedBy} • ${report.date} • Reason: ${report.reason}`}
                badge={
                  <WireBadge variant={report.status === 'pending' ? 'default' : 'outline'}>
                    {report.status}
                  </WireBadge>
                }
                onClick={() => handleOpenReport(report)}
              />
            ))}
          </div>
        )}
      </WireCard>

      {/* Report Detail Modal */}
      <WireModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedReport(null);
        }}
        title="Report Details"
      >
        {selectedReport && (
          <div className="space-y-4">
            <div className="border-2 border-black p-3">
              <p className="text-sm text-gray-600">Post Title</p>
              <p className="font-bold">{selectedReport.postTitle}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="border-2 border-black p-3">
                <p className="text-sm text-gray-600">Reported User</p>
                <p className="font-bold">{selectedReport.reportedUser}</p>
              </div>
              <div className="border-2 border-black p-3">
                <p className="text-sm text-gray-600">Reported By</p>
                <p className="font-bold">{selectedReport.reportedBy}</p>
              </div>
            </div>

            <div className="border-2 border-black p-3">
              <p className="text-sm text-gray-600">Reason</p>
              <p className="font-bold">{selectedReport.reason}</p>
            </div>

            <div className="border-2 border-gray-300 p-3 bg-gray-50">
              <p className="text-sm font-medium mb-2">Post Content Preview:</p>
              <p className="text-sm text-gray-600">
                [This would show the actual content of the reported post]
              </p>
            </div>

            <WireTextarea
              label="Action Notes (logged)"
              placeholder="Add notes about your moderation action..."
              value={actionNote}
              onChange={setActionNote}
              rows={3}
            />

            <div className="space-y-2">
              <p className="font-medium text-sm">Moderation Actions:</p>
              
              <WireButton fullWidth variant="secondary" onClick={handleHidePost}>
                <EyeOff size={20} className="inline mr-2" />
                Hide Post
              </WireButton>

              <WireButton fullWidth variant="ghost" onClick={handleUnhidePost}>
                <Eye size={20} className="inline mr-2" />
                Unhide Post
              </WireButton>

              <WireButton fullWidth variant="danger" onClick={handleWarnUser}>
                <AlertTriangle size={20} className="inline mr-2" />
                Warn User
              </WireButton>

              <WireButton fullWidth onClick={handleResolve}>
                Mark as Resolved
              </WireButton>
            </div>

            {/* User Flow Indicator */}
            <div className="mt-4 p-3 border-2 border-gray-300 bg-gray-50">
              <p className="text-xs font-medium mb-1">Moderator Flow:</p>
              <p className="text-xs text-gray-600">
                Report Queue → Review Details → Take Action → Log Notes → Mark Resolved
              </p>
            </div>
          </div>
        )}
      </WireModal>
    </div>
  );
};