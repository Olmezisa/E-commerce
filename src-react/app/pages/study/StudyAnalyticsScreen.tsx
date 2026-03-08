import React from 'react';
import { useNavigate } from 'react-router';
import {
  WireCard,
  WireChartPlaceholder,
  WireTabs,
} from '../../components/wireframe/WireComponents';
import { ArrowLeft } from 'lucide-react';

export const StudyAnalyticsScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <div className="border-b-2 border-black p-4">
        <button onClick={() => navigate('/study')} className="flex items-center gap-2 hover:bg-gray-100 p-2 -m-2">
          <ArrowLeft size={20} />
          <span className="font-medium">Back to Study Tracking</span>
        </button>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Study Analytics</h1>

        {/* Time Period Tabs */}
        <WireTabs
          tabs={[
            {
              label: 'Daily',
              content: (
                <div className="space-y-6">
                  <WireCard title="Daily Study Time">
                    <WireChartPlaceholder type="bar" height="h-64" />
                    <p className="text-sm text-gray-600 mt-2 text-center">Last 7 days</p>
                  </WireCard>

                  <WireCard title="Today's Breakdown">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border-2 border-black p-4">
                        <p className="text-sm text-gray-600 mb-1">Total Time</p>
                        <p className="text-3xl font-bold">2.5h</p>
                      </div>
                      <div className="border-2 border-black p-4">
                        <p className="text-sm text-gray-600 mb-1">Sessions</p>
                        <p className="text-3xl font-bold">3</p>
                      </div>
                    </div>
                  </WireCard>
                </div>
              ),
            },
            {
              label: 'Weekly',
              content: (
                <div className="space-y-6">
                  <WireCard title="Weekly Study Time">
                    <WireChartPlaceholder type="line" height="h-64" />
                    <p className="text-sm text-gray-600 mt-2 text-center">Last 4 weeks</p>
                  </WireCard>

                  <WireCard title="This Week's Stats">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="border-2 border-black p-4">
                        <p className="text-sm text-gray-600 mb-1">Total</p>
                        <p className="text-2xl font-bold">18.5h</p>
                      </div>
                      <div className="border-2 border-black p-4">
                        <p className="text-sm text-gray-600 mb-1">Avg/Day</p>
                        <p className="text-2xl font-bold">2.6h</p>
                      </div>
                      <div className="border-2 border-black p-4">
                        <p className="text-sm text-gray-600 mb-1">Goal</p>
                        <p className="text-2xl font-bold">65%</p>
                      </div>
                    </div>
                  </WireCard>
                </div>
              ),
            },
            {
              label: 'Subject Distribution',
              content: (
                <div className="space-y-6">
                  <WireCard title="Subject Distribution">
                    <WireChartPlaceholder type="pie" height="h-64" />
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
                      <div className="p-2 border border-black">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-gray-800"></div>
                          <span className="text-sm">Math</span>
                        </div>
                        <p className="font-bold mt-1">35%</p>
                      </div>
                      <div className="p-2 border border-black">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-gray-600"></div>
                          <span className="text-sm">Chemistry</span>
                        </div>
                        <p className="font-bold mt-1">25%</p>
                      </div>
                      <div className="p-2 border border-black">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-gray-400"></div>
                          <span className="text-sm">Physics</span>
                        </div>
                        <p className="font-bold mt-1">20%</p>
                      </div>
                      <div className="p-2 border border-black">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 bg-gray-200"></div>
                          <span className="text-sm">Other</span>
                        </div>
                        <p className="font-bold mt-1">20%</p>
                      </div>
                    </div>
                  </WireCard>

                  <WireCard title="Top Subjects This Month">
                    <div className="space-y-3">
                      {['Mathematics - 45h', 'Chemistry - 32h', 'Physics - 28h', 'Biology - 25h'].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 border-2 border-gray-300">
                          <span className="font-medium">{item}</span>
                          <div className="w-32 h-2 border border-black bg-gray-200">
                            <div className="h-full bg-black" style={{ width: `${90 - i * 15}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </WireCard>
                </div>
              ),
            },
            {
              label: 'Goal Completion',
              content: (
                <div className="space-y-6">
                  <WireCard title="Weekly Goal Progress">
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="font-medium">This Week: 18.5h / 28h</span>
                          <span className="font-bold">66%</span>
                        </div>
                        <div className="w-full h-8 border-2 border-black bg-gray-100">
                          <div className="h-full bg-black" style={{ width: '66%' }}></div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div className="border-2 border-black p-4">
                          <p className="text-sm text-gray-600 mb-1">Days on Track</p>
                          <p className="text-3xl font-bold">4/7</p>
                        </div>
                        <div className="border-2 border-black p-4">
                          <p className="text-sm text-gray-600 mb-1">Remaining</p>
                          <p className="text-3xl font-bold">9.5h</p>
                        </div>
                      </div>
                    </div>
                  </WireCard>

                  <WireCard title="Monthly Goal">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">March: 72h / 120h</span>
                      <span className="font-bold">60%</span>
                    </div>
                    <div className="w-full h-8 border-2 border-black bg-gray-100">
                      <div className="h-full bg-black" style={{ width: '60%' }}></div>
                    </div>
                  </WireCard>
                </div>
              ),
            },
          ]}
        />
      </div>
    </div>
  );
};
