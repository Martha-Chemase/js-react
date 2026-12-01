import { useMemo, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';

const initialStudents = [
  { name: 'Olivia Rhye', id: 'ST-2048', grade: 'Grade 10', className: '10A · Oak', email: 'olivia.rhye@northstar.edu', attendance: 'Present', color: 'coral' },
  { name: 'Phoenix Baker', id: 'ST-2047', grade: 'Grade 9', className: '9B · Maple', email: 'phoenix.baker@northstar.edu', attendance: 'Present', color: 'lavender' },
  { name: 'Lana Steiner', id: 'ST-2046', grade: 'Grade 11', className: '11A · Cedar', email: 'lana.steiner@northstar.edu', attendance: 'Late', color: 'mint' },
  { name: 'Demi Wilkinson', id: 'ST-2045', grade: 'Grade 8', className: '8C · Willow', email: 'demi.wilkinson@northstar.edu', attendance: 'Present', color: 'blue' },
  { name: 'Candice Wu', id: 'ST-2044', grade: 'Grade 10', className: '10B · Oak', email: 'candice.wu@northstar.edu', attendance: 'Absent', color: 'yellow' },
  { name: 'Natali Craig', id: 'ST-2043', grade: 'Grade 12', className: '12A · Cedar', email: 'natali.craig@northstar.edu', attendance: 'Present', color: 'pink' },
];

const navigation = [
  { label: 'Overview', path: '/', icon: 'grid', group: 'Workspace' },
  { label: 'Students', path: '/students', icon: 'users', badge: '1,248' },
  { label: 'Teachers', path: '/teachers', icon: 'teacher' },
  { label: 'Classes', path: '/classes', icon: 'book' },
  { label: 'Attendance', path: '/attendance', icon: 'check' },
  { label: 'Courses', path: '/courses', icon: 'library' },
  { label: 'Calendar', path: '/calendar', icon: 'calendar' },
  { label: 'Finance', path: '/finance', icon: 'wallet', group: 'Management' },
  { label: 'Reports', path: '/reports', icon: 'chart' },
  { label: 'Settings', path: '/settings', icon: 'settings', group: 'Personal' },
];

function Icon({ name, size = 18 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    teacher: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="m18 8 2 2 4-4" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    check: <><path d="M9 11 12 14 22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>,
    library: <><path d="m16 6 4 14M12 6l4 14M8 8l4 12M4 10l4 10M2 20h20" /><path d="M2 4h20v2H2z" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
    wallet: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9h18M16 15h.01M7 5V3h11v2" /></>,
    chart: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-5 5" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1-.1 1.7Z" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name] || paths.grid}</svg>;
}

function Avatar({ name, color = 'blue', small = false }) {
  const initials = name.trim().split(/\s+/).length === 1 ? name.slice(0, 2) : name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('');
  return <span className={`avatar avatar-${color}${small ? ' avatar-small' : ''}`} aria-label={name}>{initials}</span>;
}

function AppLayout({ students, setStudents, search, setSearch }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const location = useLocation();
  const page = navigation.find((item) => item.path === location.pathname);
  const title = page?.label || (location.pathname === '/contact' ? 'Contact' : 'Overview');

  return (
    <div className="app-shell">
      <aside className={`sidebar${sidebarOpen ? ' sidebar-open' : ''}`}>
        <Link className="brand" to="/" onClick={() => setSidebarOpen(false)}>
          <span className="brand-mark">n.</span>
          <span className="brand-name">northstar<span>academy</span></span>
          <span className="brand-switch"><Icon name="chevron" size={15} /></span>
        </Link>
        <div className="school-chip"><span className="school-dot" /> 2024–2025 <span className="term-label">Academic year</span></div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item, index) => (
            <div key={item.path}>
              {item.group && <div className={`nav-group${index ? ' nav-group-spaced' : ''}`}>{item.group}</div>}
              <NavLink end={item.path === '/'} to={item.path} className={({ isActive }) => `nav-link${isActive ? ' nav-link-active' : ''}`} onClick={() => setSidebarOpen(false)}>
                <Icon name={item.icon} size={18} /><span>{item.label}</span>{item.badge && <span className="nav-count">{item.badge}</span>}
              </NavLink>
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><span className="help-icon">?</span><div><strong>Need a hand?</strong><span>Visit our help center</span></div><Icon name="arrow" size={15} /></div>
          <button className="user-switch" type="button" aria-label="Signed in as Alex Morgan">
            <Avatar name="Alex Morgan" color="navy" small />
            <span className="user-details"><strong>Alex Morgan</strong><span>School administrator</span></span>
            <Icon name="more" size={18} />
          </button>
        </div>
      </aside>
      {sidebarOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setSidebarOpen(false)} />}
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setSidebarOpen(true)}><Icon name="menu" /></button>
          <div className="breadcrumb"><span>Northstar Academy</span><Icon name="chevron" size={14} /><strong>{title}</strong></div>
          <div className="topbar-actions">
            <label className="search-box"><Icon name="search" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search anything..." aria-label="Search" /><kbd>⌘ K</kbd></label>
            <div className="notification-wrap">
              <button className={`icon-button notification-button${notificationsOpen ? ' icon-button-on' : ''}`} aria-label="Notifications" onClick={() => setNotificationsOpen(!notificationsOpen)}><Icon name="bell" size={19} /><i /></button>
              {notificationsOpen && <div className="notification-popover"><strong>You're all caught up</strong><p>New announcements and reminders will appear here.</p><span>Last checked just now</span></div>}
            </div>
            <div className="topbar-divider" />
            <button className="profile-button" type="button"><Avatar name="Alex Morgan" color="navy" small /><span>Alex Morgan</span><Icon name="chevron" size={14} /></button>
          </div>
        </header>
        <div className="content-area">
          <Routes>
            <Route path="/" element={<Dashboard students={students} />} />
            <Route path="/students" element={<StudentsPage students={students} setStudents={setStudents} search={search} />} />
            <Route path="/teachers" element={<TeachersPage search={search} />} />
            <Route path="/classes" element={<ClassesPage />} />
            <Route path="/attendance" element={<AttendancePage students={students} />} />
            <Route path="/courses" element={<CoursesPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Dashboard students={students} />} />
          </Routes>
          <footer className="page-footer"><span>© 2025 Northstar Academy</span><span>Made for brighter futures <span className="footer-spark">✳</span></span></footer>
        </div>
      </main>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, children }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{children && <div className="heading-actions">{children}</div>}</div>;
}

function Button({ children, variant = 'primary', icon, onClick, type = 'button' }) {
  return <button className={`button button-${variant}`} type={type} onClick={onClick}>{icon && <Icon name={icon} size={16} />}{children}</button>;
}

function Dashboard({ students }) {
  return <>
    <PageHeading eyebrow="MONDAY, MAY 19, 2025" title="Good morning, Alex 👋" description="Here’s what’s happening across your school today." />
    <section className="stats-grid" aria-label="School statistics">
      <StatCard label="Total students" value="1,248" change="+8.2%" note="vs. last semester" icon="users" tone="blue" />
      <StatCard label="Teaching staff" value="84" change="+2 new" note="this academic year" icon="teacher" tone="violet" />
      <StatCard label="Attendance today" value="94.6%" change="+1.4%" note="vs. last week" icon="check" tone="green" />
      <StatCard label="Fee collection" value="82%" change="On track" note="Term 2 collection" icon="wallet" tone="orange" />
    </section>
    <div className="dashboard-grid">
      <section className="panel attendance-overview">
        <div className="panel-heading"><div><h2>Attendance overview</h2><p>Daily attendance across all grades</p></div><button className="select-control">This week <Icon name="chevron" size={14} /></button></div>
        <div className="chart-legend"><span><i className="legend-dot legend-blue" />Present</span><span><i className="legend-dot legend-pale" />Absent</span><span className="chart-total">94.6% <small>average</small></span></div>
        <div className="bar-chart" role="img" aria-label="Attendance was between 87 and 97 percent this week">
          {[['Mon', 74, 20], ['Tue', 82, 15], ['Wed', 70, 25], ['Thu', 89, 11], ['Fri', 79, 19], ['Sat', 42, 8], ['Sun', 31, 5]].map(([day, present, absent]) => <div className="bar-day" key={day}><div className="bar-stack"><span style={{ height: `${present}%` }} /><i style={{ height: `${absent}%` }} /></div><small>{day}</small></div>)}
        </div>
        <div className="chart-footer"><span><b>1,181</b> students present today</span><Link to="/attendance">View attendance <Icon name="arrow" size={14} /></Link></div>
      </section>
      <section className="panel events-panel">
        <div className="panel-heading"><div><h2>Upcoming events</h2><p>What’s on this week</p></div><Link className="text-icon-link" to="/calendar">View calendar <Icon name="arrow" size={14} /></Link></div>
        <Event date="21" month="MAY" title="Science fair" detail="9:00 AM · Main hall" color="event-blue" />
        <Event date="22" month="MAY" title="Parent–teacher meetings" detail="2:30 PM · Classrooms" color="event-peach" />
        <Event date="24" month="MAY" title="Inter-school athletics" detail="8:00 AM · Sports field" color="event-green" />
        <div className="event-note"><span className="event-note-icon"><Icon name="calendar" size={16} /></span><span><b>3 events</b> coming up this week</span><Icon name="chevron" size={15} /></div>
      </section>
    </div>
    <div className="dashboard-grid lower-grid">
      <section className="panel students-panel">
        <div className="panel-heading"><div><h2>Recently added students</h2><p>Welcome our newest learners</p></div><Link className="text-icon-link" to="/students">View all <Icon name="arrow" size={14} /></Link></div>
        <StudentTable students={students.slice(0, 4)} compact />
      </section>
      <section className="panel activity-panel">
        <div className="panel-heading"><div><h2>Quick updates</h2><p>Latest from your school</p></div><button className="icon-button muted-icon" aria-label="More updates"><Icon name="more" /></button></div>
        <Activity initials="JM" color="coral" title="James Miller" action="submitted the Grade 9 math reports" time="12 min ago" />
        <Activity initials="AM" color="blue" title="Ava Mitchell" action="shared a new announcement" time="1 hour ago" />
        <Activity initials="SP" color="mint" title="Sofia Patel" action="marked 10B attendance complete" time="2 hours ago" />
        <Link className="activity-link" to="/reports">See all activity <Icon name="chevron" size={14} /></Link>
      </section>
    </div>
  </>;
}

function StatCard({ label, value, change, note, icon, tone }) {
  return <article className="stat-card"><div className={`stat-icon stat-${tone}`}><Icon name={icon} size={18} /></div><span className="stat-label">{label}</span><div className="stat-value">{value}</div><div className="stat-note"><span className="stat-change">{change}</span>{note}</div><span className="stat-decoration" /></article>;
}

function Event({ date, month, title, detail, color }) {
  return <div className="event-row"><div className={`event-date ${color}`}><b>{date}</b><span>{month}</span></div><div className="event-copy"><strong>{title}</strong><span>{detail}</span></div><Icon name="chevron" size={15} /></div>;
}

function Activity({ initials, color, title, action, time }) {
  return <div className="activity-row"><Avatar name={initials} color={color} small /><div className="activity-copy"><p><strong>{title}</strong> {action}</p><span>{time}</span></div></div>;
}

function StudentsPage({ students, setStudents, search }) {
  const [grade, setGrade] = useState('All grades');
  const [modalOpen, setModalOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const filtered = useMemo(() => students.filter((student) => {
    const matchesSearch = `${student.name} ${student.id} ${student.email} ${student.className}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (grade === 'All grades' || student.grade === grade);
  }), [students, search, grade]);

  function addStudent(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name').trim();
    const gradeName = formData.get('grade');
    const newStudent = { name, id: `ST-${2048 + students.length}`, grade: gradeName, className: `${gradeName.replace('Grade ', '')}A · Oak`, email: formData.get('email').trim(), attendance: 'Present', color: 'lavender' };
    setStudents((current) => [newStudent, ...current]);
    setModalOpen(false);
    setNotice(`${name} has been added to the student directory.`);
    window.setTimeout(() => setNotice(''), 3500);
  }

  function exportStudents() {
    const csv = ['Name,Student ID,Grade,Class,Email,Attendance', ...filtered.map((student) => [student.name, student.id, student.grade, student.className, student.email, student.attendance].map((value) => `"${value}"`).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'northstar-students.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  return <>
    <PageHeading eyebrow="SCHOOL DIRECTORY" title="Students" description="Keep track of your learners and their school records.">
      <Button variant="secondary" icon="download" onClick={exportStudents}>Export</Button><Button icon="plus" onClick={() => setModalOpen(true)}>Add student</Button>
    </PageHeading>
    {notice && <div className="success-message" role="status">{notice}</div>}
    <section className="panel directory-panel">
      <div className="directory-toolbar"><div><h2>All students <span className="count-pill">{students.length}</span></h2><p>A directory of every student enrolled at Northstar.</p></div><label className="filter-select"><span className="sr-only">Filter by grade</span><select value={grade} onChange={(event) => setGrade(event.target.value)}><option>All grades</option>{[8, 9, 10, 11, 12].map((number) => <option key={number}>Grade {number}</option>)}</select></label></div>
      {filtered.length ? <StudentTable students={filtered} /> : <div className="empty-state"><Icon name="search" size={25} /><strong>No students found</strong><span>Try a different search or grade filter.</span></div>}
      <div className="table-footer"><span>Showing <b>{filtered.length}</b> of <b>{students.length}</b> students</span><div><button disabled aria-label="Previous page">‹</button><button className="page-number">1</button><button disabled aria-label="Next page">›</button></div></div>
    </section>
    {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="student-modal-title"><div className="modal-heading"><div><span className="eyebrow">STUDENT DIRECTORY</span><h2 id="student-modal-title">Add a student</h2><p>Enter the learner’s details to add them to your directory.</p></div><button className="icon-button" aria-label="Close dialog" onClick={() => setModalOpen(false)}><Icon name="close" /></button></div><form onSubmit={addStudent}><label>Full name<input name="name" required placeholder="e.g. Jordan Lee" /></label><label>Email address<input name="email" type="email" required placeholder="jordan@northstar.edu" /></label><label>Grade<select name="grade">{[8, 9, 10, 11, 12].map((number) => <option key={number}>Grade {number}</option>)}</select></label><div className="modal-actions"><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button type="submit" icon="plus">Add student</Button></div></form></section></div>}
  </>;
}

function StudentTable({ students, compact = false }) {
  return <div className="table-scroll"><table className={compact ? 'student-table compact-table' : 'student-table'}><thead><tr><th>Student</th><th>Student ID</th><th>Grade & class</th><th>Email address</th><th>Status</th>{!compact && <th><span className="sr-only">Actions</span></th>}</tr></thead><tbody>{students.map((student) => <tr key={student.id}><td><div className="student-name-cell"><Avatar name={student.name} color={student.color} small /><strong>{student.name}</strong></div></td><td className="id-cell">{student.id}</td><td>{student.className}</td><td className="email-cell">{student.email}</td><td><span className={`status-badge status-${student.attendance.toLowerCase()}`}><i />{student.attendance}</span></td>{!compact && <td><button className="icon-button muted-icon row-more" aria-label={`More options for ${student.name}`}><Icon name="more" size={17} /></button></td>}</tr>)}</tbody></table></div>;
}

const teachers = [
  { name: 'James Miller', subject: 'Mathematics', room: 'Room 204', color: 'coral', email: 'james.miller@northstar.edu' },
  { name: 'Ava Mitchell', subject: 'English Literature', room: 'Room 112', color: 'blue', email: 'ava.mitchell@northstar.edu' },
  { name: 'Sofia Patel', subject: 'Biology', room: 'Science lab', color: 'mint', email: 'sofia.patel@northstar.edu' },
  { name: 'Ethan Chen', subject: 'History', room: 'Room 308', color: 'yellow', email: 'ethan.chen@northstar.edu' },
  { name: 'Grace Kim', subject: 'Visual Arts', room: 'Arts studio', color: 'pink', email: 'grace.kim@northstar.edu' },
  { name: 'Noah Williams', subject: 'Physical Education', room: 'Sports hall', color: 'lavender', email: 'noah.williams@northstar.edu' },
];

function TeachersPage({ search }) {
  const shown = teachers.filter((teacher) => `${teacher.name} ${teacher.subject} ${teacher.email}`.toLowerCase().includes(search.toLowerCase()));
  return <><PageHeading eyebrow="OUR EDUCATORS" title="Teachers" description="Meet the people inspiring our students every day."><Button icon="plus">Add teacher</Button></PageHeading><div className="people-grid">{shown.map((teacher) => <article className="person-card" key={teacher.email}><div className="person-card-top"><Avatar name={teacher.name} color={teacher.color} /><button className="icon-button muted-icon" aria-label={`More options for ${teacher.name}`}><Icon name="more" /></button></div><h2>{teacher.name}</h2><p>{teacher.subject} teacher</p><div className="person-card-meta"><span><Icon name="pin" size={15} />{teacher.room}</span><a href={`mailto:${teacher.email}`} aria-label={`Email ${teacher.name}`}><Icon name="mail" size={15} />Contact</a></div></article>)}</div>{!shown.length && <div className="panel empty-state"><Icon name="search" size={25} /><strong>No teachers found</strong><span>Try another search term.</span></div>}</>;
}

const classData = [
  { name: 'Grade 8 · Willow', students: 82, teacher: 'Grace Kim', room: 'Room 101', color: 'event-blue' },
  { name: 'Grade 9 · Maple', students: 96, teacher: 'James Miller', room: 'Room 204', color: 'event-green' },
  { name: 'Grade 10 · Oak', students: 104, teacher: 'Ava Mitchell', room: 'Room 112', color: 'event-peach' },
  { name: 'Grade 11 · Cedar', students: 88, teacher: 'Sofia Patel', room: 'Room 306', color: 'event-violet' },
];

function ClassesPage() {
  return <><PageHeading eyebrow="CLASSROOMS" title="Classes" description="Class lists, homeroom teachers and room assignments."><Button icon="plus">Create class</Button></PageHeading><div className="class-grid">{classData.map((item) => <article className="panel class-card" key={item.name}><div className="class-card-top"><span className={`class-icon ${item.color}`}><Icon name="book" size={19} /></span><button className="icon-button muted-icon" aria-label={`More options for ${item.name}`}><Icon name="more" /></button></div><h2>{item.name}</h2><p>{item.students} students enrolled</p><div className="class-card-footer"><div className="teacher-inline"><Avatar name={item.teacher} color="blue" small /><span>{item.teacher}</span></div><span>{item.room}</span></div></article>)}</div><section className="panel schedule-panel"><div className="panel-heading"><div><h2>Today’s timetable</h2><p>Monday, May 19 · Grade 10A</p></div><button className="select-control">Grade 10A <Icon name="chevron" size={14} /></button></div><div className="schedule-list"><ScheduleItem time="08:30" subject="Mathematics" teacher="James Miller" room="Room 204" color="schedule-blue" /><ScheduleItem time="09:45" subject="English Literature" teacher="Ava Mitchell" room="Room 112" color="schedule-peach" /><ScheduleItem time="11:15" subject="Biology" teacher="Sofia Patel" room="Science lab" color="schedule-green" /><ScheduleItem time="13:00" subject="World History" teacher="Ethan Chen" room="Room 308" color="schedule-violet" /></div></section></>;
}

function ScheduleItem({ time, subject, teacher, room, color }) {
  return <div className="schedule-item"><span className="schedule-time">{time}</span><i className={`schedule-marker ${color}`} /><div className="schedule-subject"><strong>{subject}</strong><span>{teacher}</span></div><span className="schedule-room">{room}</span></div>;
}

function AttendancePage({ students }) {
  const [attendance, setAttendance] = useState(students.map((student) => ({ ...student })));
  const present = attendance.filter((student) => student.attendance === 'Present').length;
  function cycleStatus(id) {
    const statuses = ['Present', 'Late', 'Absent'];
    setAttendance((current) => current.map((student) => {
      if (student.id !== id) return student;
      return { ...student, attendance: statuses[(statuses.indexOf(student.attendance) + 1) % statuses.length] };
    }));
  }
  return <><PageHeading eyebrow="DAILY REGISTER · MONDAY, MAY 19" title="Attendance" description="A quick look at who's here and who's missing."><Button variant="secondary" icon="download">Export register</Button></PageHeading><section className="stats-grid attendance-stats"><StatCard label="Present today" value={`${present}`} change="On campus" note={`out of ${attendance.length} shown`} icon="check" tone="green" /><StatCard label="Late arrivals" value={`${attendance.filter((s) => s.attendance === 'Late').length}`} change="Needs follow-up" note="check in with families" icon="clock" tone="orange" /><StatCard label="Absent today" value={`${attendance.filter((s) => s.attendance === 'Absent').length}`} change="2 excused" note="review attendance notes" icon="users" tone="violet" /></section><section className="panel directory-panel"><div className="directory-toolbar"><div><h2>Today’s register <span className="count-pill">{attendance.length}</span></h2><p>Select a status to update a student’s register.</p></div><button className="select-control"><Icon name="calendar" size={15} /> May 19, 2025 <Icon name="chevron" size={14} /></button></div><div className="table-scroll"><table className="student-table attendance-table"><thead><tr><th>Student</th><th>Student ID</th><th>Grade & class</th><th>Attendance status</th><th>Last updated</th></tr></thead><tbody>{attendance.map((student, index) => <tr key={student.id}><td><div className="student-name-cell"><Avatar name={student.name} color={student.color} small /><strong>{student.name}</strong></div></td><td className="id-cell">{student.id}</td><td>{student.className}</td><td><button className={`status-badge status-button status-${student.attendance.toLowerCase()}`} onClick={() => cycleStatus(student.id)} aria-label={`Change ${student.name}'s attendance, currently ${student.attendance}`}><i />{student.attendance}</button></td><td className="id-cell">{index < 3 ? '8:4' + (index + 1) + ' AM' : '8:52 AM'}</td></tr>)}</tbody></table></div></section></>;
}

const courses = [
  { name: 'Mathematics', subject: 'Core subject', grade: 'Grades 8–12', lessons: '48 lessons', students: 320, icon: '∑', color: 'course-blue', teacher: 'James Miller' },
  { name: 'English Literature', subject: 'Core subject', grade: 'Grades 8–12', lessons: '36 lessons', students: 286, icon: 'Aa', color: 'course-peach', teacher: 'Ava Mitchell' },
  { name: 'Biology', subject: 'Science', grade: 'Grades 9–12', lessons: '32 lessons', students: 198, icon: '✳', color: 'course-green', teacher: 'Sofia Patel' },
  { name: 'World History', subject: 'Humanities', grade: 'Grades 8–12', lessons: '28 lessons', students: 242, icon: '◷', color: 'course-violet', teacher: 'Ethan Chen' },
  { name: 'Visual Arts', subject: 'Elective', grade: 'Grades 8–12', lessons: '24 lessons', students: 104, icon: '◒', color: 'course-pink', teacher: 'Grace Kim' },
  { name: 'Physical Education', subject: 'Wellbeing', grade: 'Grades 8–12', lessons: '30 lessons', students: 315, icon: '↗', color: 'course-yellow', teacher: 'Noah Williams' },
];

function CoursesPage() {
  return <><PageHeading eyebrow="LEARNING & CURRICULUM" title="Courses" description="Explore the subjects and learning programs at Northstar."><Button icon="plus">Add course</Button></PageHeading><div className="course-grid">{courses.map((course) => <article className="panel course-card-new" key={course.name}><div className="course-card-top"><span className={`course-icon ${course.color}`}>{course.icon}</span><button className="icon-button muted-icon" aria-label={`More options for ${course.name}`}><Icon name="more" /></button></div><span className="course-subject">{course.subject}</span><h2>{course.name}</h2><p>{course.grade} <span>·</span> {course.lessons}</p><div className="course-progress"><div><span>Enrolled students</span><strong>{course.students}</strong></div><div className="progress-track"><span style={{ width: `${Math.min(course.students / 3.5, 96)}%` }} /></div></div><div className="course-teacher"><Avatar name={course.teacher} color="blue" small /><span>{course.teacher}</span><Icon name="chevron" size={14} /></div></article>)}</div></>;
}

const calendarEvents = [
  { day: '21', month: 'MAY', title: 'Science fair', time: '9:00 AM – 1:00 PM', location: 'Main hall', tag: 'School event', color: 'event-blue' },
  { day: '22', month: 'MAY', title: 'Parent–teacher meetings', time: '2:30 PM – 5:30 PM', location: 'Classrooms', tag: 'Meetings', color: 'event-peach' },
  { day: '24', month: 'MAY', title: 'Inter-school athletics', time: '8:00 AM – 3:00 PM', location: 'Sports field', tag: 'Sports', color: 'event-green' },
  { day: '27', month: 'MAY', title: 'Mid-term assessments begin', time: 'All day', location: 'All classrooms', tag: 'Academic', color: 'event-violet' },
];

function CalendarPage() {
  return <><PageHeading eyebrow="SCHOOL PLANNER" title="Calendar" description="Stay ahead of school events, activities and important dates."><Button icon="plus">Add event</Button></PageHeading><section className="panel calendar-panel"><div className="calendar-month"><div><h2>May 2025</h2><p>4 events this month</p></div><div className="month-controls"><button aria-label="Previous month">‹</button><button>Today</button><button aria-label="Next month">›</button></div></div><div className="calendar-days">{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <span key={day}>{day}</span>)}</div><div className="calendar-dates">{Array.from({ length: 35 }, (_, index) => { const date = index - 2; const actual = date > 0 && date <= 31; return <span className={`${actual ? '' : 'other-month'}${date === 19 ? ' current-day' : ''}${[21, 22, 24, 27].includes(date) ? ' has-event' : ''}`} key={index}>{actual ? date : date <= 0 ? 30 + date : date - 31}{[21, 22, 24, 27].includes(date) && <i />}</span>; })}</div></section><section className="panel event-list-panel"><div className="panel-heading"><div><h2>Upcoming events</h2><p>Coming up at Northstar Academy</p></div></div>{calendarEvents.map((event) => <div className="calendar-event" key={event.title}><div className={`event-date ${event.color}`}><b>{event.day}</b><span>{event.month}</span></div><div className="calendar-event-copy"><span className="event-tag">{event.tag}</span><h3>{event.title}</h3><span><Icon name="clock" size={14} />{event.time}</span><span><Icon name="pin" size={14} />{event.location}</span></div><Icon name="chevron" size={15} /></div>)}</section></>;
}

const invoices = [
  { student: 'Olivia Rhye', grade: 'Grade 10 · 10A', amount: '$1,250.00', due: 'May 24, 2025', status: 'Paid', color: 'coral' },
  { student: 'Phoenix Baker', grade: 'Grade 9 · 9B', amount: '$1,250.00', due: 'May 24, 2025', status: 'Pending', color: 'lavender' },
  { student: 'Lana Steiner', grade: 'Grade 11 · 11A', amount: '$1,450.00', due: 'May 26, 2025', status: 'Overdue', color: 'mint' },
  { student: 'Demi Wilkinson', grade: 'Grade 8 · 8C', amount: '$1,100.00', due: 'May 28, 2025', status: 'Paid', color: 'blue' },
];

function FinancePage() {
  return <><PageHeading eyebrow="SCHOOL ACCOUNTS" title="Finance" description="A clear overview of fees, invoices and school collections."><Button variant="secondary" icon="download">Export report</Button><Button icon="plus">Create invoice</Button></PageHeading><section className="stats-grid finance-stats"><StatCard label="Collected this term" value="$284,650" change="+12.8%" note="compared to last term" icon="wallet" tone="green" /><StatCard label="Outstanding fees" value="$42,380" change="86 invoices" note="awaiting payment" icon="clock" tone="orange" /><StatCard label="Collection rate" value="82.1%" change="+4.3%" note="term target: 90%" icon="chart" tone="blue" /></section><section className="panel directory-panel"><div className="directory-toolbar"><div><h2>Recent invoices</h2><p>Latest student fee payments and outstanding balances.</p></div><button className="select-control">All statuses <Icon name="chevron" size={14} /></button></div><div className="table-scroll"><table className="student-table finance-table"><thead><tr><th>Student</th><th>Grade & class</th><th>Amount</th><th>Due date</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{invoices.map((invoice) => <tr key={invoice.student}><td><div className="student-name-cell"><Avatar name={invoice.student} color={invoice.color} small /><strong>{invoice.student}</strong></div></td><td>{invoice.grade}</td><td><strong>{invoice.amount}</strong></td><td className="id-cell">{invoice.due}</td><td><span className={`status-badge status-${invoice.status.toLowerCase()}`}><i />{invoice.status}</span></td><td><button className="icon-button muted-icon row-more" aria-label={`More options for ${invoice.student}'s invoice`}><Icon name="more" size={17} /></button></td></tr>)}</tbody></table></div><div className="table-footer"><span>Showing <b>4</b> recent invoices</span><Link className="text-icon-link" to="/reports">View finance report <Icon name="arrow" size={14} /></Link></div></section></>;
}

function ReportsPage() {
  const reports = [
    { title: 'Student enrollment', desc: 'Enrollment trends by grade and academic year.', icon: 'users', tone: 'stat-blue', updated: 'Updated today' },
    { title: 'Attendance summary', desc: 'Daily, weekly and term attendance records.', icon: 'check', tone: 'stat-green', updated: 'Updated 1 hour ago' },
    { title: 'Academic performance', desc: 'Assessment outcomes and grade-level progress.', icon: 'chart', tone: 'stat-violet', updated: 'Updated yesterday' },
    { title: 'Fee collection', desc: 'Payments, outstanding balances and fee trends.', icon: 'wallet', tone: 'stat-orange', updated: 'Updated today' },
  ];
  return <><PageHeading eyebrow="INSIGHTS & ANALYTICS" title="Reports" description="Turn school data into a clearer picture of student success."><Button variant="secondary" icon="download">Export summary</Button></PageHeading><div className="report-grid">{reports.map((report) => <article className="panel report-card" key={report.title}><div className={`stat-icon ${report.tone}`}><Icon name={report.icon} /></div><h2>{report.title}</h2><p>{report.desc}</p><div className="report-card-footer"><span>{report.updated}</span><button className="text-icon-link">Open report <Icon name="arrow" size={14} /></button></div></article>)}</div><section className="panel report-callout"><span className="report-callout-mark"><Icon name="chart" size={22} /></span><div><h2>Your school, at a glance</h2><p>Enrollment is up 8.2% this year, and attendance is trending above the 93% school target.</p></div><span className="report-callout-stat">+8.2% <small>student growth</small></span></section></>;
}

function SettingsPage() {
  const [toggles, setToggles] = useState({ attendance: true, announcements: true, weekly: false });
  const settings = [
    ['attendance', 'Attendance reminders', 'Get a reminder when a class register is incomplete.'],
    ['announcements', 'School announcements', 'Receive updates about events and school notices.'],
    ['weekly', 'Weekly digest', 'A Monday morning summary of your school’s activity.'],
  ];
  return <><PageHeading eyebrow="YOUR WORKSPACE" title="Settings" description="Manage your preferences and school information." /><div className="settings-layout"><section className="panel settings-panel"><div className="panel-heading"><div><h2>Notification preferences</h2><p>Choose which updates you’d like to receive.</p></div></div>{settings.map(([key, title, description]) => <div className="setting-row" key={key}><div><strong>{title}</strong><span>{description}</span></div><button className={`toggle${toggles[key] ? ' toggle-on' : ''}`} role="switch" aria-checked={toggles[key]} aria-label={title} onClick={() => setToggles((current) => ({ ...current, [key]: !current[key] }))}><i /></button></div>)}</section><section className="panel school-info-panel"><div className="panel-heading"><div><h2>School profile</h2><p>Your school’s public details.</p></div></div><div className="school-info-row"><span>School name</span><strong>Northstar Academy</strong></div><div className="school-info-row"><span>Academic year</span><strong>2024–2025</strong></div><div className="school-info-row"><span>School email</span><strong>hello@northstar.edu</strong></div><div className="school-info-row"><span>Location</span><strong>Nairobi, Kenya</strong></div><Button variant="secondary">Edit school profile</Button></section></div></>;
}

function ContactPage() {
  return <><PageHeading eyebrow="WE’RE HERE TO HELP" title="Contact us" description="Reach the right person on our school team." /><div className="contact-grid"><article className="panel contact-card"><span className="contact-icon stat-blue"><Icon name="mail" size={20} /></span><span className="eyebrow">GENERAL ENQUIRIES</span><h2>School office</h2><p>Questions about enrollment, school hours or general information.</p><a href="mailto:hello@northstar.edu">hello@northstar.edu</a><span className="contact-detail">Monday – Friday · 8:00 AM – 4:00 PM</span></article><article className="panel contact-card"><span className="contact-icon stat-green"><Icon name="users" size={20} /></span><span className="eyebrow">FAMILY SUPPORT</span><h2>Student services</h2><p>Our student services team is here for learners and their families.</p><a href="mailto:students@northstar.edu">students@northstar.edu</a><span className="contact-detail">Replies within one school day</span></article><article className="panel contact-card"><span className="contact-icon stat-violet"><Icon name="pin" size={20} /></span><span className="eyebrow">COME SAY HELLO</span><h2>Visit our campus</h2><p>We’d love to welcome you for a tour of our school community.</p><span className="contact-address">Westlands Road, Nairobi, Kenya</span><span className="contact-detail">Visits by appointment</span></article></div></>;
}

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState('');
  return <BrowserRouter><AppLayout students={students} setStudents={setStudents} search={search} setSearch={setSearch} /></BrowserRouter>;
}

export default App;
