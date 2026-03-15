import React, { useState } from 'react';
import { 
  Plus, 
  Clock, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  MoreVertical, 
  Calendar,
  BookOpen,
  Edit2,
  Trash2,
  User,
  Lock,
  Palette,
  ChevronRight,
  BookMarked,
  ClipboardList,
  Sun,
  Moon
} from 'lucide-react';
import { Card, Button, Badge, PageTransition, Input, Modal } from './UI';
import { MOCK_SEMESTERS, MOCK_SUBJECTS, MOCK_ASSIGNMENTS, MOCK_NOTES } from '../constants';
import { Status } from '../types';

export const Dashboard = () => {
  const upcomingAssignments = MOCK_ASSIGNMENTS.filter(a => a.status !== 'Completed').slice(0, 3);
  const recentNotes = MOCK_NOTES.slice(0, 2);

  return (
    <PageTransition>
      <div className="space-y-6 md:space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Welcome back, Mostafa</h1>
            <p className="text-sm md:text-base text-muted-foreground">Here's what's happening with your studies today.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <section className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <Clock className="mr-2 text-primary" size={20} /> Upcoming Deadlines
              </h3>
              <div className="grid gap-4">
                {upcomingAssignments.map((assignment) => (
                  <Card key={assignment.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        assignment.status === 'Overdue' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'
                      }`}>
                        {assignment.status === 'Overdue' ? <AlertCircle size={20} /> : <Calendar size={20} />}
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium truncate">{assignment.title}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {MOCK_SUBJECTS.find(s => s.id === assignment.subjectId)?.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                      <p className="text-sm font-medium">{assignment.deadline}</p>
                      <Badge variant={assignment.status === 'Overdue' ? 'destructive' : 'secondary'}>
                        {assignment.status}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center">
                <FileText className="mr-2 text-primary" size={20} /> Recent Notes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recentNotes.map((note) => (
                  <Card key={note.id} className="p-4 space-y-3 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium line-clamp-1">{note.title}</h4>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <MoreVertical size={14} />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{note.content}</p>
                    <div className="flex items-center justify-between pt-2 border-t border-border">
                      <span className="text-xs text-muted-foreground">{note.updatedAt}</span>
                      <span className="text-xs font-medium truncate ml-2">{MOCK_SUBJECTS.find(s => s.id === note.subjectId)?.name}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="space-y-4">
              <h3 className="text-lg font-semibold">Pending Assignments</h3>
              <div className="space-y-3">
                {MOCK_ASSIGNMENTS.filter(a => a.status === 'Pending').map(a => (
                  <div key={a.id} className="flex items-center space-x-3 p-2 hover:bg-accent rounded-lg transition-colors cursor-pointer group">
                    <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                    <span className="text-sm font-medium flex-1 group-hover:text-primary transition-colors truncate">{a.title}</span>
                    <ChevronRight size={14} className="text-muted-foreground flex-shrink-0" />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export const Semesters = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Semesters</h1>
          <Button className="w-full sm:w-auto" onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2" size={18} /> Add Semester
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_SEMESTERS.map((semester) => (
            <Card key={semester.id} className="p-6 space-y-4 hover:border-primary/50 transition-all group cursor-pointer">
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1 min-w-0">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors truncate">{semester.name}</h3>
                  <p className="text-sm text-muted-foreground">Academic Year 2023-2024</p>
                </div>
                <Badge variant="secondary" className="flex-shrink-0">{semester.subjectCount} Subjects</Badge>
              </div>
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 flex-shrink-0" size={14} />
                  <span className="truncate">{semester.startDate} — {semester.endDate}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <BookOpen className="mr-2 flex-shrink-0" size={14} />
                  <span>Active Semester</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">View Subjects</Button>
            </Card>
          ))}
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Semester">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Semester Name</label>
              <Input placeholder="e.g. Fall 2024" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Start Date</label>
                <Input type="date" required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">End Date</label>
                <Input type="date" required />
              </div>
            </div>
            <div className="pt-4 flex space-x-3">
              <Button variant="outline" className="flex-1" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button className="flex-1" type="submit">Create Semester</Button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};

export const Subjects = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Subjects</h1>
          <Button className="w-full sm:w-auto" onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2" size={18} /> Add Subject
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_SUBJECTS.map((subject) => (
            <Card key={subject.id} className="p-6 space-y-4 hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                  <BookMarked size={24} />
                </div>
                <div className="flex space-x-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Edit2 size={14} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
              <div className="space-y-1 min-w-0">
                <h3 className="text-lg font-bold truncate">{subject.name}</h3>
                <p className="text-sm text-muted-foreground truncate">{subject.instructor}</p>
              </div>
              <div className="pt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="truncate mr-2">{MOCK_SEMESTERS.find(s => s.id === subject.semesterId)?.name}</span>
                <span className="flex items-center flex-shrink-0">
                  <ClipboardList className="mr-1" size={12} /> 4 Assignments
                </span>
              </div>
            </Card>
          ))}
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Subject">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject Name</label>
              <Input placeholder="e.g. Advanced Mathematics" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Instructor</label>
              <Input placeholder="e.g. Dr. Sarah Smith" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Semester</label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                {MOCK_SEMESTERS.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="pt-4 flex space-x-3">
              <Button variant="outline" className="flex-1" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button className="flex-1" type="submit">Add Subject</Button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};

export const Assignments = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusBadge = (status: Status) => {
    switch (status) {
      case 'Completed': return <Badge variant="success">{status}</Badge>;
      case 'Overdue': return <Badge variant="destructive">{status}</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Assignments</h1>
          <Button className="w-full sm:w-auto" onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2" size={18} /> Add Assignment
          </Button>
        </div>
        
        {/* Desktop Table View */}
        <Card className="hidden md:block overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-muted/50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold">Title</th>
                  <th className="px-6 py-4 text-sm font-semibold">Subject</th>
                  <th className="px-6 py-4 text-sm font-semibold">Deadline</th>
                  <th className="px-6 py-4 text-sm font-semibold">Status</th>
                  <th className="px-6 py-4 text-sm font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_ASSIGNMENTS.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-accent/30 transition-colors group">
                    <td className="px-6 py-4 text-sm font-medium">{assignment.title}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {MOCK_SUBJECTS.find(s => s.id === assignment.subjectId)?.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{assignment.deadline}</td>
                    <td className="px-6 py-4 text-sm">{getStatusBadge(assignment.status)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <CheckCircle2 size={14} className="text-emerald-500" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit2 size={14} />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Mobile Card View */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {MOCK_ASSIGNMENTS.map((assignment) => (
            <Card key={assignment.id} className="p-4 space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h3 className="font-bold">{assignment.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {MOCK_SUBJECTS.find(s => s.id === assignment.subjectId)?.name}
                  </p>
                </div>
                {getStatusBadge(assignment.status)}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock size={14} className="mr-1" />
                  {assignment.deadline}
                </div>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Edit2 size={16} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Assignment">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Assignment Title</label>
              <Input placeholder="e.g. Final Research Paper" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                {MOCK_SUBJECTS.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Deadline</label>
              <Input type="date" required />
            </div>
            <div className="pt-4 flex space-x-3">
              <Button variant="outline" className="flex-1" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button className="flex-1" type="submit">Create Assignment</Button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};

export const Notes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Notes</h1>
          <Button className="w-full sm:w-auto" onClick={() => setIsModalOpen(true)}>
            <Plus className="mr-2" size={18} /> New Note
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Subjects</h3>
            <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 gap-2 lg:space-y-1 no-scrollbar">
              {MOCK_SUBJECTS.map(s => (
                <button key={s.id} className="flex-shrink-0 lg:w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-accent transition-colors flex items-center justify-between group whitespace-nowrap lg:whitespace-normal">
                  <span>{s.name}</span>
                  <span className="hidden lg:inline text-xs text-muted-foreground group-hover:text-primary ml-2">2</span>
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MOCK_NOTES.map((note) => (
              <Card key={note.id} className="p-6 space-y-4 flex flex-col hover:shadow-md transition-all">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-lg font-bold truncate">{note.title}</h3>
                  <div className="flex space-x-1 flex-shrink-0">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Edit2 size={14} />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground flex-1 line-clamp-4">{note.content}</p>
                <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                  <span className="truncate mr-2">{MOCK_SUBJECTS.find(s => s.id === note.subjectId)?.name}</span>
                  <span className="flex-shrink-0">Updated {note.updatedAt}</span>
                </div>
              </Card>
            ))}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="border-2 border-dashed border-border rounded-xl p-6 flex flex-col items-center justify-center text-muted-foreground hover:border-primary/50 hover:text-primary transition-all space-y-2 min-h-[200px]"
            >
              <Plus size={32} />
              <span className="font-medium">Create new note</span>
            </button>
          </div>
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Note">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Note Title</label>
              <Input placeholder="e.g. Lecture 1: Introduction" required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                {MOCK_SUBJECTS.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Content</label>
              <textarea 
                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Start typing your notes..."
              ></textarea>
            </div>
            <div className="pt-4 flex space-x-3">
              <Button variant="outline" className="flex-1" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button className="flex-1" type="submit">Save Note</Button>
            </div>
          </form>
        </Modal>
      </div>
    </PageTransition>
  );
};

export const Settings = ({ isDarkMode, toggleDarkMode }: { isDarkMode: boolean; toggleDarkMode: () => void }) => {
  return (
    <PageTransition>
      <div className="max-w-4xl space-y-8">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Settings</h1>
        
        <section className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center">
            <User className="mr-2" size={20} /> Profile Information
          </h3>
          <Card className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full bg-muted overflow-hidden">
                  <img src="https://picsum.photos/seed/me/200/200" alt="Profile" referrerPolicy="no-referrer" />
                </div>
                <button className="absolute inset-0 bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                  <Edit2 size={18} />
                </button>
              </div>
              <div className="space-y-1 text-center sm:text-left">
                <h4 className="text-xl font-bold">Mostafa Kamal</h4>
                <p className="text-sm text-muted-foreground">mostafa@university.edu</p>
                <Button variant="outline" size="sm" className="mt-2">Change Avatar</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input defaultValue="Mostafa Kamal" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input defaultValue="mostafa@university.edu" />
              </div>
            </div>
            <Button className="w-full sm:w-auto">Save Changes</Button>
          </Card>
        </section>

        <section className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center">
            <Lock className="mr-2" size={20} /> Security
          </h3>
          <Card className="p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Current Password</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <Input type="password" placeholder="••••••••" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm New Password</label>
                <Input type="password" placeholder="••••••••" />
              </div>
            </div>
            <Button variant="outline" className="w-full sm:w-auto">Update Password</Button>
          </Card>
        </section>

        <section className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center">
            <Palette className="mr-2" size={20} /> Appearance
          </h3>
          <Card className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h4 className="font-medium">Theme Mode</h4>
              <p className="text-sm text-muted-foreground">Switch between light and dark theme</p>
            </div>
            <Button variant="outline" onClick={toggleDarkMode} className="w-full sm:w-auto">
              {isDarkMode ? <Sun className="mr-2" size={18} /> : <Moon className="mr-2" size={18} />}
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </Card>
        </section>
      </div>
    </PageTransition>
  );
};
