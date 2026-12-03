import React, { useCallback, useEffect, useMemo, useState } from 'react';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '');
const USER_ID = import.meta.env.VITE_USER_ID || '22222222-2222-2222-2222-222222222222';
const categories = ['All', 'AI', 'Robotics', 'Open Source'];
const art = [
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1561144257-e32e8efc6b0f?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85',
];

function Icon({ children, className = '' }) {
  return <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>;
}

function eventCategory(title = '') {
  const text = title.toLowerCase();
  if (text.includes('robot')) return 'Robotics';
  if (text.includes('open source') || text.includes('opensource')) return 'Open Source';
  if (text.includes('ai') || text.includes('machine learning')) return 'AI';
  return 'Other';
}

function dateLabel(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
}

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', 'X-User-Id': USER_ID, ...options.headers },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.detail || 'Something went wrong. Please try again.');
  return data;
}

function Header({ page, navigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="topbar">
      <nav className="nav wrap" aria-label="Primary navigation">
        <button className="brand" onClick={() => navigate('')} aria-label="CampusConnect home">
          <span className="brand-mark"><Icon>hub</Icon></span><span>CampusConnect</span>
        </button>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <button className={page !== 'registrations' ? 'nav-link active' : 'nav-link'} onClick={() => { navigate(''); setMenuOpen(false); }}>Explore Events</button>
          <button className={page === 'registrations' ? 'nav-link active' : 'nav-link'} onClick={() => { navigate('registrations'); setMenuOpen(false); }}>My Registrations</button>
        </div>
        <div className="nav-right">
          <div className="user-pill"><span className="avatar"><Icon>person</Icon></span><span>student1@campus.edu</span></div>
          <button className="icon-button menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}><Icon>{menuOpen ? 'close' : 'menu'}</Icon></button>
        </div>
      </nav>
    </header>
  );
}

function EventCard({ event, index, onOpen }) {
  const category = eventCategory(event.title);
  const seats = Number.isFinite(event.seats_left) ? event.seats_left : null;
  return (
    <article className="event-card">
      <button className="card-image" onClick={() => onOpen(event.id)} aria-label={`View ${event.title}`}>
        <img src={event.image_url || art[index % art.length]} alt="" loading="lazy" />
        <span className="image-category">{category}</span>
      </button>
      <div className="card-body">
        <div className="card-heading"><h2>{event.title}</h2>{seats !== null && <span className="seat-badge">{seats} {seats === 1 ? 'seat' : 'seats'} left</span>}</div>
        <div className="event-meta">
          {dateLabel(event.event_date || event.date) && <span><Icon>calendar_today</Icon>{dateLabel(event.event_date || event.date)}</span>}
          {event.location && <span><Icon>location_on</Icon>{event.location}</span>}
          {!event.event_date && !event.date && !event.location && <span><Icon>groups</Icon>Campus community event</span>}
        </div>
        <div className="card-footer"><span className={`status ${event.status === 'open' ? 'status-open' : 'status-closed'}`}><i />{event.status === 'open' ? 'Registration open' : 'Registration closed'}</span>
          <button className="button button-primary button-small" onClick={() => onOpen(event.id)}>View Details <Icon>arrow_forward</Icon></button>
        </div>
      </div>
    </article>
  );
}

function Explore({ events, loading, error, query, setQuery, category, setCategory, onOpen, retry }) {
  const visible = useMemo(() => events.filter((event) => {
    const matchesQuery = `${event.title || ''} ${event.description || ''}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (category === 'All' || eventCategory(event.title) === category);
  }), [events, query, category]);
  return (
    <main className="wrap main-content">
      <section className="page-intro">
        <div className="eyebrow"><span className="eyebrow-line" /> YOUR CAMPUS, IN MOTION</div>
        <h1>Find your next campus<br className="desktop-break" /> <span>experience.</span></h1>
        <p>Discover workshops, hackathons, and student-led tech sessions happening across campus this semester.</p>
      </section>
      <section className="discovery" aria-label="Search and filter events">
        <label className="search-box"><Icon>search</Icon><input type="search" placeholder="Search events..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search events" />{query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search"><Icon>close</Icon></button>}</label>
        <div className="filters" role="group" aria-label="Event categories">{categories.map((item) => <button key={item} className={`filter-chip ${category === item ? 'selected' : ''}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </section>
      <section className="events-section" aria-label="Upcoming events">
        <div className="section-heading"><div><span className="section-kicker">MADE FOR YOU</span><h2>Upcoming events</h2></div><span className="event-count">{loading ? 'Loading…' : `${visible.length} ${visible.length === 1 ? 'event' : 'events'}`}</span></div>
        {error ? <div className="notice error-notice"><Icon>cloud_off</Icon><div><strong>Couldn’t load events</strong><p>{error}</p><button className="text-button" onClick={retry}>Try again <Icon>arrow_forward</Icon></button></div></div> : loading ? <div className="event-grid">{[1, 2, 3].map((n) => <div className="skeleton-card" key={n}><div className="skeleton-image" /><div className="skeleton-lines" /></div>)}</div> : visible.length ? <div className="event-grid">{visible.map((event, index) => <EventCard key={event.id} event={event} index={index} onOpen={onOpen} />)}</div> : <div className="empty-state"><span className="empty-icon"><Icon>event_busy</Icon></span><h3>No events found</h3><p>Try a different search or category to find your next campus experience.</p><button className="button button-secondary" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
      </section>
      <section className="community-banner"><div className="banner-icon"><Icon>auto_awesome</Icon></div><div><span>GOOD THINGS HAPPEN TOGETHER</span><h2>Your next big idea starts here.</h2><p>Meet your people, learn something new, and make campus yours.</p></div><div className="banner-orbit orbit-one" /><div className="banner-orbit orbit-two" /></section>
    </main>
  );
}

function Detail({ id, onBack, onRegister, registeredIds, busyId }) {
  const [event, setEvent] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let live = true;
    request(`/api/events/${encodeURIComponent(id)}`).then((data) => { if (live) setEvent(data); }).catch((e) => { if (live) setError(e.message); });
    return () => { live = false; };
  }, [id]);
  if (error) return <main className="wrap main-content"><button className="back-link" onClick={onBack}><Icon>arrow_back</Icon> Back to events</button><div className="empty-state"><Icon>error</Icon><h2>Event unavailable</h2><p>{error}</p></div></main>;
  if (!event) return <main className="wrap main-content"><div className="skeleton-card detail-skeleton"><div className="skeleton-image" /></div></main>;
  const registered = registeredIds.includes(event.id);
  const full = Number(event.seats_left) <= 0;
  return <main className="wrap main-content detail-page">
    <button className="back-link" onClick={onBack}><Icon>arrow_back</Icon> All events</button>
    <article className="detail-card">
      <div className="detail-cover"><img src={event.image_url || art[0]} alt="" /><span className="image-category">{eventCategory(event.title)}</span></div>
      <div className="detail-content"><div className="eyebrow"><span className="eyebrow-line" /> CAMPUS EVENT</div><h1>{event.title}</h1>
        <div className="detail-facts">{(event.event_date || event.date) && <span><Icon>calendar_today</Icon>{dateLabel(event.event_date || event.date)}</span>}{event.location && <span><Icon>location_on</Icon>{event.location}</span>}<span className="seat-badge"><Icon>groups</Icon>{Number.isFinite(event.seats_left) ? `${event.seats_left} seats left` : `${event.capacity} seats`}</span></div>
        <p className="detail-description">{event.description || 'Join fellow students for this campus event. Connect with your community, learn something new, and bring your ideas to life.'}</p>
        {event.status !== 'open' && <div className="notice inline-notice"><Icon>info</Icon>Registration is closed for this event.</div>}
        {registered && <div className="notice success-notice"><Icon>check_circle</Icon>You’re registered for this event.</div>}
        {full && event.status === 'open' && <div className="notice error-notice"><Icon>error</Icon>Registration is full.</div>}
        {!registered && <button className={`button ${full || event.status !== 'open' ? 'button-disabled' : 'button-primary'} register-button`} disabled={full || event.status !== 'open' || busyId === event.id} onClick={() => onRegister(event.id)}>{busyId === event.id ? 'Registering…' : full ? 'Event Full' : event.status !== 'open' ? 'Registration Closed' : 'Register Now'}{!full && event.status === 'open' && <Icon>arrow_forward</Icon>}</button>}
      </div>
    </article>
  </main>;
}

function Registrations({ items, loading, error, onOpen, retry }) {
  return <main className="wrap main-content registrations-page"><div className="page-intro compact-intro"><div className="eyebrow"><span className="eyebrow-line" /> YOUR CAMPUS PLANS</div><h1>My <span>registrations.</span></h1><p>All the events you’ve saved a seat for, in one place.</p></div>
    <section className="registrations-section"><div className="section-heading"><div><span className="section-kicker">YOUR LINEUP</span><h2>Registered events</h2></div><span className="event-count">{loading ? 'Loading…' : `${items.length} ${items.length === 1 ? 'event' : 'events'}`}</span></div>
      {error ? <div className="notice error-notice"><Icon>cloud_off</Icon><div><strong>Couldn’t load registrations</strong><p>{error}</p><button className="text-button" onClick={retry}>Try again <Icon>arrow_forward</Icon></button></div></div> : loading ? <div className="skeleton-card detail-skeleton" /> : items.length ? <div className="registration-list">{items.map((item, index) => { const event = item.events || item.event || item; return <button className="registration-row" key={item.id || event.id} onClick={() => onOpen(event.id)}><span className="registration-date"><Icon>event</Icon></span><span className="registration-info"><strong>{event.title}</strong><small>{dateLabel(event.event_date || event.date) || 'Campus event'}{event.location ? ` · ${event.location}` : ''}</small></span><span className="registered-badge"><Icon>check_circle</Icon> Registered</span><Icon className="row-arrow">arrow_forward</Icon></button>; })}</div> : <div className="empty-state"><span className="empty-icon"><Icon>event_available</Icon></span><h3>Your calendar is open</h3><p>You haven’t registered for any events yet. Find something you’re excited about.</p><button className="button button-primary" onClick={() => onOpen(null)}>Explore events <Icon>arrow_forward</Icon></button></div>}
    </section>
  </main>;
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#\/?/, ''));
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingRegistrations, setLoadingRegistrations] = useState(true);
  const [eventsError, setEventsError] = useState('');
  const [registrationsError, setRegistrationsError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [busyId, setBusyId] = useState(null);

  const navigate = useCallback((next) => { const hash = next ? `#/${next}` : '#/'; window.history.pushState({}, '', hash); setRoute(next); window.scrollTo(0, 0); }, []);
  useEffect(() => { const sync = () => setRoute(window.location.hash.replace(/^#\/?/, '')); window.addEventListener('popstate', sync); window.addEventListener('hashchange', sync); return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync); }; }, []);
  const loadEvents = useCallback(async () => { setLoadingEvents(true); setEventsError(''); try { const data = await request('/api/events'); setEvents(Array.isArray(data) ? data : []); } catch (e) { setEventsError(`${e.message} Check that the backend is running at ${API_URL}.`); } finally { setLoadingEvents(false); } }, []);
  const loadRegistrations = useCallback(async () => { setLoadingRegistrations(true); setRegistrationsError(''); try { const data = await request('/api/me/registrations'); setRegistrations(Array.isArray(data) ? data : []); } catch (e) { setRegistrationsError(`${e.message} Check that the backend is running at ${API_URL}.`); } finally { setLoadingRegistrations(false); } }, []);
  useEffect(() => { loadEvents(); loadRegistrations(); }, [loadEvents, loadRegistrations]);
  const onRegister = async (id) => {
    setBusyId(id);
    try { await request('/api/registrations', { method: 'POST', body: JSON.stringify({ event_id: id }) }); await Promise.all([loadEvents(), loadRegistrations()]); }
    catch (e) { window.alert(e.message === 'DUPLICATE_REGISTRATION' ? 'You’re already registered for this event.' : e.message === 'EVENT_FULL' ? 'This event has just filled up.' : e.message); }
    finally { setBusyId(null); }
  };
  const page = route === 'registrations' ? 'registrations' : route ? 'detail' : 'explore';
  return <><Header page={page} navigate={navigate} />{page === 'explore' ? <Explore events={events} loading={loadingEvents} error={eventsError} query={query} setQuery={setQuery} category={category} setCategory={setCategory} onOpen={(id) => navigate(`event/${encodeURIComponent(id)}`)} retry={loadEvents} /> : page === 'registrations' ? <Registrations items={registrations} loading={loadingRegistrations} error={registrationsError} onOpen={(id) => id ? navigate(`event/${encodeURIComponent(id)}`) : navigate('')} retry={loadRegistrations} /> : <Detail key={route} id={decodeURIComponent(route.slice('event/'.length))} onBack={() => navigate('')} onRegister={onRegister} registeredIds={registrations.map((item) => (item.events || item.event || item).id)} busyId={busyId} />}
    <footer className="site-footer"><div className="wrap footer-inner"><div className="footer-brand"><span className="brand-mark"><Icon>hub</Icon></span><span>CampusConnect</span></div><span>Made for campus life <span className="footer-heart">♥</span></span><span>© {new Date().getFullYear()} CampusConnect</span></div></footer>
  </>;
}
