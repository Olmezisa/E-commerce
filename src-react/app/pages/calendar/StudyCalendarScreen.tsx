import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../../context/AppContext';
import {
  WireCard,
  WireButton,
  WireBadge,
  WireModal,
  WireInput,
  WireSelect,
  WireTextarea,
} from '../../components/wireframe/WireComponents';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, Edit, Trash2, Check, X } from 'lucide-react';
import { WebHeader } from '../../components/layout/WebHeader';

export const StudyCalendarScreen: React.FC = () => {
  const { state } = useApp();
  const navigate = useNavigate();
  const isMobile = state.viewMode === 'mobile';
  const [view, setView] = useState<'month' | 'week'>('month');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 3)); // March 3, 2026
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock calendar events
  const events = [
    {
      id: '1',
      date: '2026-03-03',
      subject: 'Mathematics',
      topic: 'Logarithms',
      time: '14:00',
      duration: 90,
      status: 'completed',
      type: 'study',
    },
    {
      id: '2',
      date: '2026-03-05',
      subject: 'Physics',
      topic: 'Optics',
      time: '16:00',
      duration: 60,
      status: 'scheduled',
      type: 'study',
    },
    {
      id: '3',
      date: '2026-03-07',
      subject: 'Chemistry',
      topic: 'Acids and Bases',
      time: '10:00',
      duration: 120,
      status: 'scheduled',
      type: 'study',
    },
    {
      id: '4',
      date: '2026-03-10',
      subject: 'Mathematics',
      topic: 'Complete Logarithms',
      time: '',
      duration: 0,
      status: 'scheduled',
      type: 'milestone',
    },
    {
      id: '5',
      date: '2026-03-02',
      subject: 'Physics',
      topic: 'Mechanics',
      time: '15:00',
      duration: 90,
      status: 'missed',
      type: 'study',
    },
  ];

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    // Add empty cells for days before the first day of month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getEventsForDate = (day: number) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  return (
    <div className={`min-h-screen bg-white ${isMobile ? '' : 'flex flex-col'}`}>
      {!isMobile && <WebHeader />}

      <div className={`${isMobile ? 'p-4' : 'flex-1 max-w-7xl mx-auto w-full p-8'}`}>
        {/* Title & Actions (Web) */}
        {!isMobile && (
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">Study Calendar</h1>
              <p className="text-gray-600">Plan and track your study schedule</p>
            </div>
            <div className="flex gap-3">
              <WireButton variant="secondary" onClick={() => setView(view === 'month' ? 'week' : 'month')}>
                {view === 'month' ? 'Week View' : 'Month View'}
              </WireButton>
              <WireButton onClick={() => setShowAddModal(true)}>
                <Plus size={20} className="inline mr-2" />
                Add Event
              </WireButton>
            </div>
          </div>
        )}

        {/* Mobile: View Toggle & Add Button */}
        {isMobile && (
          <div className="px-4 pt-4 space-y-3 mb-6">
            <div className="flex gap-2">
              <WireButton
                fullWidth
                variant={view === 'month' ? 'primary' : 'ghost'}
                onClick={() => setView('month')}
              >
                Month
              </WireButton>
              <WireButton
                fullWidth
                variant={view === 'week' ? 'primary' : 'ghost'}
                onClick={() => setView('week')}
              >
                Week
              </WireButton>
            </div>
            <WireButton fullWidth onClick={() => setShowAddModal(true)}>
              <Plus size={20} className="inline mr-2" />
              Add Study Event
            </WireButton>
          </div>
        )}

        {/* Calendar Navigation */}
        <div className={`flex justify-between items-center mb-6 ${isMobile ? 'px-4' : ''}`}>
          <WireButton variant="ghost" onClick={previousMonth}>
            <ChevronLeft size={20} />
          </WireButton>
          <h2 className="text-xl font-bold">{monthName}</h2>
          <WireButton variant="ghost" onClick={nextMonth}>
            <ChevronRight size={20} />
          </WireButton>
        </div>

        {/* Month View */}
        {view === 'month' && (
          <WireCard className={isMobile ? 'mx-4' : ''}>
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b-2 border-black mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center font-bold py-2 text-sm">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(currentDate).map((day, index) => {
                const dayEvents = day ? getEventsForDate(day) : [];
                const isToday = day === 3 && currentDate.getMonth() === 2;
                
                return (
                  <div
                    key={index}
                    className={`min-h-20 border border-gray-300 p-1 ${
                      day ? 'bg-white' : 'bg-gray-100'
                    } ${isToday ? 'border-2 border-black' : ''}`}
                  >
                    {day && (
                      <>
                        <div className={`text-sm font-bold mb-1 ${isToday ? 'text-black' : ''}`}>
                          {day}
                        </div>
                        {dayEvents.map((event) => (
                          <div
                            key={event.id}
                            className={`text-xs p-1 mb-1 border ${
                              event.status === 'completed'
                                ? 'bg-black text-white border-black'
                                : event.status === 'missed'
                                ? 'bg-white text-red-600 border-red-600'
                                : 'bg-white border-black'
                            }`}
                          >
                            {event.type === 'milestone' ? '🎯' : '📚'} {event.topic.slice(0, 8)}
                            {event.topic.length > 8 && '...'}
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex gap-4 mt-4 pt-4 border-t-2 border-gray-300 text-xs">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-black"></div>
                <span>Completed</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 border border-black"></div>
                <span>Scheduled</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 border border-red-600"></div>
                <span>Missed</span>
              </div>
              <div className="flex items-center gap-1">
                <span>🎯 Milestone</span>
              </div>
            </div>
          </WireCard>
        )}

        {/* Week View */}
        {view === 'week' && (
          <div className={isMobile ? 'px-4 space-y-3' : 'space-y-3'}>
            {['2026-03-03', '2026-03-04', '2026-03-05', '2026-03-06', '2026-03-07', '2026-03-08', '2026-03-09'].map(
              (dateStr) => {
                const date = new Date(dateStr);
                const dayEvents = events.filter((e) => e.date === dateStr);
                const dayName = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

                return (
                  <WireCard key={dateStr}>
                    <div className="font-bold mb-3 pb-2 border-b-2 border-gray-300">{dayName}</div>
                    {dayEvents.length === 0 ? (
                      <p className="text-gray-600 text-sm">No events scheduled</p>
                    ) : (
                      <div className="space-y-2">
                        {dayEvents.map((event) => (
                          <div
                            key={event.id}
                            className={`border-l-4 pl-3 py-2 ${
                              event.status === 'completed'
                                ? 'border-black bg-gray-50'
                                : event.status === 'missed'
                                ? 'border-red-600 bg-red-50'
                                : 'border-gray-400'
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-bold">{event.topic}</h4>
                                  {event.status === 'completed' && <Check size={16} className="text-green-600" />}
                                  {event.status === 'missed' && <X size={16} className="text-red-600" />}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {event.subject}
                                  {event.time && ` • ${event.time} (${event.duration}min)`}
                                </div>
                              </div>
                              <div className="flex gap-1">
                                <WireButton size="sm" variant="ghost">
                                  <Edit size={14} />
                                </WireButton>
                                <WireButton size="sm" variant="ghost">
                                  <Trash2 size={14} />
                                </WireButton>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </WireCard>
                );
              }
            )}
          </div>
        )}

        {/* Upcoming Events Summary */}
        <WireCard title="Upcoming Events" className={isMobile ? 'm-4 mt-6' : 'mt-6'}>
          <div className="space-y-3">
            {events
              .filter((e) => e.status === 'scheduled' && new Date(e.date) >= new Date('2026-03-03'))
              .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
              .slice(0, 3)
              .map((event) => (
                <div key={event.id} className="flex justify-between items-center border-b border-gray-300 pb-3 last:border-b-0">
                  <div className="flex-1">
                    <h4 className="font-bold">{event.topic}</h4>
                    <p className="text-sm text-gray-600">
                      {event.subject} • {event.date}
                      {event.time && ` at ${event.time}`}
                    </p>
                  </div>
                  <WireBadge variant="outline">{event.type === 'milestone' ? '🎯' : '📚'}</WireBadge>
                </div>
              ))}
          </div>
        </WireCard>

        {/* Statistics */}
        <div className={`grid ${isMobile ? 'grid-cols-2' : 'grid-cols-4'} gap-4 ${isMobile ? 'px-4' : ''} mt-6`}>
          <WireCard>
            <div className="text-center">
              <div className="text-3xl font-bold">12</div>
              <div className="text-sm text-gray-600">This Week</div>
            </div>
          </WireCard>
          <WireCard>
            <div className="text-center">
              <div className="text-3xl font-bold">45</div>
              <div className="text-sm text-gray-600">This Month</div>
            </div>
          </WireCard>
          <WireCard>
            <div className="text-center">
              <div className="text-3xl font-bold">38</div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
          </WireCard>
          <WireCard>
            <div className="text-center">
              <div className="text-3xl font-bold">3</div>
              <div className="text-sm text-gray-600">Missed</div>
            </div>
          </WireCard>
        </div>
      </div>

      {/* Add Event Modal */}
      <WireModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Study Event">
        <div className="space-y-4">
          <WireSelect
            label="Type"
            options={[
              { value: 'study', label: 'Study Session' },
              { value: 'milestone', label: 'Milestone' },
            ]}
          />
          <WireSelect
            label="Subject"
            options={[
              { value: 'Mathematics', label: 'Mathematics' },
              { value: 'Physics', label: 'Physics' },
              { value: 'Chemistry', label: 'Chemistry' },
              { value: 'Biology', label: 'Biology' },
            ]}
          />
          <WireInput label="Topic" placeholder="e.g., Logarithms" />
          <WireInput label="Date" type="date" />
          <WireInput label="Time" type="time" />
          <WireInput label="Duration (minutes)" type="number" placeholder="60" />
          <WireTextarea label="Notes (Optional)" rows={2} />
          <div className="flex gap-2">
            <WireButton fullWidth onClick={() => setShowAddModal(false)}>
              <Plus size={20} className="inline mr-2" />
              Add to Calendar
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