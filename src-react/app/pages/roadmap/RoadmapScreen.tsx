import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireEmptyState,
  WireChartPlaceholder,
  WireListItem,
  WireModal,
  WireSelect,
  WireInput,
} from '../../components/wireframe/WireComponents';
import { Plus, Target, TrendingUp, AlertCircle, Calendar, CheckCircle, Clock } from 'lucide-react';

export const RoadmapScreen: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();
  const isMobile = state.viewMode === 'mobile';
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');

  // Mock data
  const subjects = [
    { name: 'Mathematics', completed: 12, inProgress: 5, weak: 3, total: 20, progress: 60 },
    { name: 'Physics', completed: 8, inProgress: 3, weak: 5, total: 16, progress: 50 },
    { name: 'Chemistry', completed: 6, inProgress: 4, weak: 4, total: 14, progress: 43 },
    { name: 'Biology', completed: 10, inProgress: 2, weak: 2, total: 14, progress: 71 },
  ];

  const weakTopics = [
    { id: '1', subject: 'Mathematics', topic: 'Logarithms', lastSeen: '2026-03-01', missRate: 75 },
    { id: '2', subject: 'Physics', topic: 'Optics - Refraction', lastSeen: '2026-02-28', missRate: 80 },
    { id: '3', subject: 'Chemistry', topic: 'Acids and Bases', lastSeen: '2026-02-27', missRate: 65 },
  ];

  const milestones = [
    { id: '1', title: 'Complete Logarithms Practice', target: '2026-03-10', status: 'active', progress: 40 },
    { id: '2', title: 'Finish Physics Optics', target: '2026-03-15', status: 'active', progress: 60 },
    { id: '3', title: 'Review All Weak Topics', target: '2026-03-20', status: 'pending', progress: 0 },
  ];

  return (
    <div className={`min-h-screen bg-white ${isMobile ? '' : ''}`}>
      <div className={`${isMobile ? 'p-4' : 'max-w-7xl mx-auto w-full p-8'}`}>
        {/* Title & Actions (Web) */}
        {!isMobile && (
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Study Roadmap</h1>
              <p className="text-gray-600">Track your progress and plan your study path</p>
            </div>
            <WireButton onClick={() => setShowAddModal(true)}>
              <Plus size={20} className="inline mr-2" />
              Add to Roadmap
            </WireButton>
          </div>
        )}

        {/* Subject Progress Overview */}
        <WireCard title="Subject Progress Overview" className={isMobile ? 'm-4 mb-6' : 'mb-6'}>
          <div className="space-y-4">
            {subjects.map((subj) => (
              <div key={subj.name} className="space-y-2">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold">{subj.name}</h4>
                  <span className="text-sm text-gray-600">{subj.progress}% Complete</span>
                </div>
                <div className="w-full h-2 border-2 border-black">
                  <div className="h-full bg-black" style={{ width: `${subj.progress}%` }}></div>
                </div>
                <div className="flex gap-4 text-sm">
                  <span>✓ {subj.completed} Completed</span>
                  <span>⏳ {subj.inProgress} In Progress</span>
                  <span>⚠ {subj.weak} Weak</span>
                </div>
              </div>
            ))}
          </div>
        </WireCard>

        {/* Mobile: Add Button */}
        {isMobile && (
          <div className="px-4 mb-6">
            <WireButton fullWidth onClick={() => setShowAddModal(true)}>
              <Plus size={20} className="inline mr-2" />
              Add Weak Topic to Roadmap
            </WireButton>
          </div>
        )}

        <div className={isMobile ? 'space-y-6' : 'grid grid-cols-2 gap-6'}>
          {/* Weak Topics to Address */}
          <WireCard title="Weak Topics to Address" className={isMobile ? 'mx-4' : ''}>
            {weakTopics.length === 0 ? (
              <WireEmptyState
                icon={<CheckCircle size={48} />}
                title="No Weak Topics"
                description="Great job! You're doing well across all subjects."
              />
            ) : (
              <div className="space-y-2">
                {weakTopics.map((topic) => (
                  <WireListItem
                    key={topic.id}
                    title={topic.topic}
                    subtitle={`${topic.subject} • Miss Rate: ${topic.missRate}%`}
                    badge={<WireBadge variant="outline">{topic.missRate}%</WireBadge>}
                    rightElement={
                      <WireButton size="sm" variant="secondary">Add</WireButton>
                    }
                  />
                ))}
              </div>
            )}
          </WireCard>

          {/* Milestones */}
          <WireCard title="Study Milestones" className={isMobile ? 'mx-4' : ''}>
            {milestones.length === 0 ? (
              <WireEmptyState
                icon={<Target size={48} />}
                title="No Milestones Yet"
                description="Add your first milestone to track your goals."
                action={<WireButton onClick={() => setShowAddModal(true)}>Add Milestone</WireButton>}
              />
            ) : (
              <div className="space-y-2">
                {milestones.map((milestone) => (
                  <div key={milestone.id} className="border-b-2 border-gray-300 pb-3 last:border-b-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-bold mb-1">{milestone.title}</h4>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar size={14} />
                          <span>Target: {milestone.target}</span>
                        </div>
                      </div>
                      {milestone.status === 'active' ? (
                        <WireBadge>Active</WireBadge>
                      ) : (
                        <WireBadge variant="outline">Pending</WireBadge>
                      )}
                    </div>
                    <div className="w-full h-2 border border-black">
                      <div className="h-full bg-black" style={{ width: `${milestone.progress}%` }}></div>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{milestone.progress}% complete</div>
                  </div>
                ))}
              </div>
            )}
          </WireCard>
        </div>

        {/* Progress Timeline (Stepper Visualization) */}
        <WireCard title="Progress Timeline" className={isMobile ? 'm-4 mt-6' : 'mt-6'}>
          <div className="space-y-6">
            {/* Week 1 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-2 border-black bg-black rounded-full flex items-center justify-center text-white font-bold">
                  ✓
                </div>
                <div className="w-0.5 h-16 bg-black"></div>
              </div>
              <div className="flex-1 pb-4">
                <h4 className="font-bold">Week 1 - Completed</h4>
                <p className="text-sm text-gray-600">Focused on Mathematics: Algebra basics</p>
                <div className="flex gap-2 mt-2">
                  <WireBadge variant="default">5 Sessions</WireBadge>
                  <WireBadge variant="outline">3 Topics</WireBadge>
                </div>
              </div>
            </div>

            {/* Week 2 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-2 border-black bg-black rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
                <div className="w-0.5 h-16 bg-gray-300"></div>
              </div>
              <div className="flex-1 pb-4">
                <h4 className="font-bold">Week 2 - In Progress</h4>
                <p className="text-sm text-gray-600">Physics: Mechanics and motion</p>
                <div className="flex gap-2 mt-2">
                  <WireBadge>Active</WireBadge>
                </div>
              </div>
            </div>

            {/* Week 3 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-2 border-gray-400 bg-white rounded-full flex items-center justify-center text-gray-400 font-bold">
                  3
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-400">Week 3 - Planned</h4>
                <p className="text-sm text-gray-400">Chemistry: Organic compounds</p>
              </div>
            </div>
          </div>
        </WireCard>

        {/* Subject-Specific Progress Chart */}
        <WireCard title="Weekly Progress by Subject" className={isMobile ? 'm-4 mt-6' : 'mt-6'}>
          <WireChartPlaceholder type="bar" height="h-64" />
          <div className="flex justify-around mt-4 text-xs">
            <div><span className="font-bold">■</span> Mathematics</div>
            <div><span className="font-bold">■</span> Physics</div>
            <div><span className="font-bold">■</span> Chemistry</div>
            <div><span className="font-bold">■</span> Biology</div>
          </div>
        </WireCard>
      </div>

      {/* Add to Roadmap Modal */}
      <WireModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add to Roadmap"
      >
        <div className="space-y-4">
          <WireSelect
            label="Subject"
            value={selectedSubject}
            onChange={setSelectedSubject}
            options={[
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Physics', label: 'Physics' },
              { value: 'Chemistry', label: 'Chemistry' },
              { value: 'Biology', label: 'Biology' },
            ]}
          />
          <WireInput label="Topic Name" placeholder="e.g., Logarithms" />
          <WireInput label="Target Date" type="date" />
          <div className="flex gap-2">
            <WireButton fullWidth onClick={() => setShowAddModal(false)}>
              <Plus size={20} className="inline mr-2" />
              Add to Roadmap
            </WireButton>
            <WireButton variant="ghost" fullWidth onClick={() => setShowAddModal(false)}>
              Cancel
            </WireButton>
          </div>
        </div>
      </WireModal>
    </div>
  );
};