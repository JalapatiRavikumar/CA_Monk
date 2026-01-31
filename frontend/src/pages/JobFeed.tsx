import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api';
import { Search, MapPin, Clock, Briefcase, Filter, Bookmark, BookmarkCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const JobFeed = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [location, setLocation] = useState('All');
    const [type, setType] = useState('All');
    const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
    const { user } = useAuth();

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const { data } = await API.get(`/jobs?keyword=${search}&location=${location}&type=${type}`);
            setJobs(data);

            if (user) {
                const { data: savedJobs } = await API.get('/users/saved-jobs');
                setSavedJobIds(savedJobs.map((j: any) => j._id));
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, [location, type, user]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchJobs();
    };

    const toggleSave = async (e: React.MouseEvent, jobId: string) => {
        e.preventDefault();
        e.stopPropagation();
        if (!user) {
            alert('Please login to save jobs');
            return;
        }
        try {
            const { data } = await API.post(`/users/save-job/${jobId}`);
            if (data.saved) {
                setSavedJobIds([...savedJobIds, jobId]);
            } else {
                setSavedJobIds(savedJobIds.filter(id => id !== jobId));
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <div style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Available Opportunities</h1>
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
                        <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="Search by title or company..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ width: '100%', padding: '1rem 1rem 1rem 3.5rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white' }}
                        />
                    </div>
                    <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={{ padding: '0 1rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white' }}
                    >
                        <option value="All">All Locations</option>
                        <option value="Remote">Remote</option>
                        <option value="New York">New York</option>
                        <option value="San Francisco">San Francisco</option>
                        <option value="London">London</option>
                        <option value="Bangalore">Bangalore</option>
                    </select>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        style={{ padding: '0 1rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white' }}
                    >
                        <option value="All">All Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                    </select>
                    <button type="submit" className="btn btn-primary">
                        Search
                    </button>
                </form>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '5rem' }}>
                    <div className="loader" style={{ border: '4px solid rgba(255,255,255,0.1)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto 1rem' }}></div>
                    <p style={{ color: 'var(--text-muted)' }}>Fetching latest opportunities...</p>
                </div>
            ) : jobs.length > 0 ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
                    {jobs.map((job: any) => (
                        <Link key={job._id} to={`/jobs/${job._id}`} className="glass-card job-card" style={{ padding: '1.5rem', transition: 'all 0.3s ease', display: 'block', textDecoration: 'none' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <span className="badge badge-blue">{job.type}</span>
                                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                    {user?.role === 'candidate' && (
                                        <button
                                            onClick={(e) => toggleSave(e, job._id)}
                                            style={{ background: 'none', border: 'none', color: savedJobIds.includes(job._id) ? 'var(--primary)' : 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem', display: 'flex', alignItems: 'center' }}
                                        >
                                            {savedJobIds.includes(job._id) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                                        </button>
                                    )}
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{new Date(job.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'white' }}>{job.title}</h3>
                            <p style={{ color: 'var(--primary)', fontWeight: '600', marginBottom: '1rem' }}>{job.company}</p>

                            <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <MapPin size={16} /> {job.location}
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    <Briefcase size={16} /> {job.location === 'Remote' ? 'Remote' : 'On-site'}
                                </span>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Posted by {job.postedBy?.name || 'Recruiter'}</span>
                                <button className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>View Details</button>
                            </div>
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="glass-card" style={{ textAlign: 'center', padding: '5rem', border: '1px dashed var(--border)' }}>
                    <Search size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem', opacity: 0.5 }} />
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No jobs found</h3>
                    <p style={{ color: 'var(--text-muted)' }}>We couldn't find any jobs matching your current filters. Try adjusting your search.</p>
                </div>
            )}
        </div>
    );
};

const ChevronRight = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
);

export default JobFeed;
