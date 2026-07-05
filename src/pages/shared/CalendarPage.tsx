import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalIcon, Clock, BookOpen, Users, AlertCircle } from 'lucide-react';
import Layout from '../../components/Layout';
import { Card, Badge, Button, Modal, Input, Select, Textarea } from '../../components/ui';
import { useAuth } from '../../lib/auth';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: 'exam' | 'meeting' | 'holiday' | 'event' | 'deadline' | 'assignment';
  description?: string;
  time?: string;
}

const SAMPLE_EVENTS: CalendarEvent[] = [
  { id: '1', title: 'Mid-Term Exams Begin', date: '2026-07-15', type: 'exam', time: '08:00' },
  { id: '2', title: 'Parent-Teacher Meeting', date: '2026-07-20', type: 'meeting', time: '14:00' },
  { id: '3', title: 'Sports Day', date: '2026-07-25', type: 'event', time: '09:00' },
  { id: '4', title: 'Fee Payment Deadline', date: '2026-07-10', type: 'deadline', time: '' },
  { id: '5', title: 'Math Assignment Due', date: '2026-07-08', type: 'assignment', time: '23:59' },
  { id: '6', title: 'End of Term', date: '2026-07-31', type: 'holiday', time: '' },
  { id: '7', title: 'Science CAT', date: '2026-07-05', type: 'exam', time: '10:00' },
  { id: '8', title: 'Staff Meeting', date: '2026-07-12', type: 'meeting', time: '16:00' },
];

const typeConfig = {
  exam:       { color: 'bg-warning-500', label: 'Exam',       badge: 'warning' as const },
  meeting:    { color: 'bg-primary-500', label: 'Meeting',    badge: 'primary' as const },
  holiday:    { color: 'bg-success-500', label: 'Holiday',    badge: 'success' as const },
  event:      { color: 'bg-secondary-500', label: 'Event',    badge: 'secondary' as const },
  deadline:   { color: 'bg-error-500',   label: 'Deadline',  badge: 'error' as const },
  assignment: { color: 'bg-accent-500',  label: 'Assignment', badge: 'accent' as const },
};

export default function CalendarPage() {
  const { user } = useAuth();
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>(SAMPLE_EVENTS);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', type: 'event', time: '', description: '' });
  const [view, setView] = useState<'month' | 'list'>('month');

  const canEdit = ['super_admin', 'school_admin', 'teacher'].includes(user?.role || '');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getEventsForDate = (day: number): CalendarEvent[] => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dateStr);
  };

  const isToday = (day: number) => {
    return today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
  };

  const handleAddEvent = () => {
    if (!newEvent.title || !selectedDate) return;
    const event: CalendarEvent = {
      id: Date.now().toString(),
      title: newEvent.title,
      date: selectedDate,
      type: newEvent.type as CalendarEvent['type'],
      time: newEvent.time,
      description: newEvent.description,
    };
    setEvents(prev => [...prev, event]);
    setShowAddModal(false);
    setNewEvent({ title: '', type: 'event', time: '', description: '' });
  };

  const upcomingEvents = events
    .filter(e => e.date >= today.toISOString().slice(0, 10))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 8);

  return (
    <Layout title="Academic Calendar" subtitle="Schedule and important dates">
      <div className="space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setView('month')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${view === 'month' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
            >
              Month View
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${view === 'list' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
            >
              List View
            </button>
          </div>
          {canEdit && selectedDate && (
            <Button onClick={() => setShowAddModal(true)}>
              <Plus size={18} /> Add Event
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Grid */}
          {view === 'month' && (
            <Card className="lg:col-span-2 p-5">
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-5">
                <button onClick={prevMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                  <ChevronLeft size={20} className="text-gray-600" />
                </button>
                <h2 className="text-xl font-bold text-gray-800">{MONTHS[month]} {year}</h2>
                <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
                  <ChevronRight size={20} className="text-gray-600" />
                </button>
              </div>

              {/* Day Headers */}
              <div className="grid grid-cols-7 mb-2">
                {DAYS.map(d => (
                  <div key={d} className="text-center text-xs font-semibold text-gray-500 py-2">{d}</div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => <div key={`empty-${i}`} />)}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const dayEvents = getEventsForDate(day);
                  const selected = selectedDate === dateStr;
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDate(dateStr)}
                      className={`
                        relative p-1 rounded-xl text-sm transition-all min-h-[52px] flex flex-col items-center
                        ${isToday(day) ? 'bg-primary-600 text-white font-bold shadow-md' : ''}
                        ${selected && !isToday(day) ? 'bg-primary-50 border-2 border-primary-300' : ''}
                        ${!isToday(day) && !selected ? 'hover:bg-gray-50' : ''}
                      `}
                    >
                      <span className={`w-7 h-7 flex items-center justify-center rounded-full font-medium ${isToday(day) ? 'text-white' : 'text-gray-800'}`}>
                        {day}
                      </span>
                      <div className="flex flex-wrap justify-center gap-0.5 mt-1">
                        {dayEvents.slice(0, 2).map(ev => (
                          <span
                            key={ev.id}
                            className={`w-1.5 h-1.5 rounded-full ${typeConfig[ev.type].color}`}
                          />
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="text-xs text-gray-400">+{dayEvents.length - 2}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Date Events */}
              {selectedDate && (
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-800">
                      {new Date(selectedDate + 'T00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </h3>
                    {canEdit && (
                      <Button size="sm" onClick={() => setShowAddModal(true)}>
                        <Plus size={14} /> Add
                      </Button>
                    )}
                  </div>
                  {getEventsForDate(parseInt(selectedDate.split('-')[2])).length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-4">No events on this day</p>
                  ) : (
                    <div className="space-y-2">
                      {getEventsForDate(parseInt(selectedDate.split('-')[2])).map(ev => (
                        <div key={ev.id} className={`flex items-start gap-3 p-3 rounded-xl border ${ev.type === 'exam' ? 'bg-warning-50 border-warning-200' : ev.type === 'holiday' ? 'bg-success-50 border-success-200' : 'bg-gray-50 border-gray-200'}`}>
                          <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${typeConfig[ev.type].color}`} />
                          <div>
                            <p className="font-medium text-gray-800">{ev.title}</p>
                            {ev.time && <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1"><Clock size={10} /> {ev.time}</p>}
                            {ev.description && <p className="text-xs text-gray-500 mt-1">{ev.description}</p>}
                          </div>
                          <Badge variant={typeConfig[ev.type].badge} size="sm">{typeConfig[ev.type].label}</Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </Card>
          )}

          {/* List View */}
          {view === 'list' && (
            <Card className="lg:col-span-2 p-5">
              <h3 className="font-semibold text-gray-800 mb-4">All Upcoming Events</h3>
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {events.sort((a, b) => a.date.localeCompare(b.date)).map(ev => (
                  <div key={ev.id} className="flex items-start gap-4 p-4 border border-gray-100 rounded-xl hover:border-primary-200 transition-colors">
                    <div className="text-center min-w-[48px]">
                      <p className="text-xs text-gray-500">{MONTHS[parseInt(ev.date.split('-')[1]) - 1].slice(0, 3)}</p>
                      <p className="text-2xl font-bold text-gray-800 leading-none">{parseInt(ev.date.split('-')[2])}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-gray-800">{ev.title}</p>
                        <Badge variant={typeConfig[ev.type].badge} size="sm">{typeConfig[ev.type].label}</Badge>
                      </div>
                      {ev.time && <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><Clock size={10} />{ev.time}</p>}
                      {ev.description && <p className="text-xs text-gray-400 mt-1">{ev.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Sidebar: Upcoming Events */}
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <CalIcon size={18} className="text-primary-600" /> Upcoming Events
              </h3>
              <div className="space-y-3">
                {upcomingEvents.map(ev => (
                  <div key={ev.id} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${typeConfig[ev.type].color}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{ev.title}</p>
                      <p className="text-xs text-gray-500">{ev.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Legend */}
            <Card className="p-5">
              <h3 className="font-semibold text-gray-800 mb-3">Event Types</h3>
              <div className="space-y-2">
                {Object.entries(typeConfig).map(([type, cfg]) => (
                  <div key={type} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${cfg.color}`} />
                    <span className="text-sm text-gray-600 capitalize">{cfg.label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Calendar Event">
        <div className="space-y-4">
          <Input
            label="Event Title"
            placeholder="Enter event title"
            value={newEvent.title}
            onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
            required
          />
          <Select
            label="Event Type"
            options={Object.entries(typeConfig).map(([v, c]) => ({ value: v, label: c.label }))}
            value={newEvent.type}
            onChange={e => setNewEvent({ ...newEvent, type: e.target.value })}
          />
          <Input
            label="Time (optional)"
            type="time"
            value={newEvent.time}
            onChange={e => setNewEvent({ ...newEvent, time: e.target.value })}
          />
          <Textarea
            label="Description (optional)"
            placeholder="Additional details..."
            value={newEvent.description}
            onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
            rows={3}
          />
        </div>
        <div className="flex gap-3 mt-6">
          <Button variant="ghost" onClick={() => setShowAddModal(false)} fullWidth>Cancel</Button>
          <Button onClick={handleAddEvent} fullWidth>Add Event</Button>
        </div>
      </Modal>
    </Layout>
  );
}
