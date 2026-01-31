import React, { useEffect, useState } from 'react';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import { Plus, Briefcase, Users, Save, ChevronRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const [jobs, setJobs] = useState<any[]>([]);
    const [applications, setApplications] = useState<any[]>([]);
    const [savedJobs, setSavedJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [activeTab, setActiveTab] = useState<'primary' | 'saved' | 'applications'>('primary');
    const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
    const [jobApplications, setJobApplications] = useState<any[]>([]);

    const [newJob, setNewJob] = useState({
        title: '', company: '', location: '', type: 'Full-time', description: '', requirements: ''
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            if (user?.role === 'recruiter') {
                const { data: allJobs } = await API.get('/jobs');
                setJobs(allJobs.filter((j: any) => j.postedBy?._id === user._id));
            } else {
                const { data: myApps } = await API.get('/applications/my');
                setApplications(myApps);
                const { data: saved } = await API.get('/users/saved-jobs');
                setSavedJobs(saved);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const fetchJobApplications = async (jobId: string) => {
        try {
            const { data } = await API.get(`/applications/job/${jobId}`);
            setJobApplications(data);
            setSelectedJobId(jobId);
            setActiveTab('applications');
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdateStatus = async (appId: string, status: string) => {
        try {
            await API.put(`/applications/${appId}/status`, { status });
            if (selectedJobId) {
                fetchJobApplications(selectedJobId);
            }
        } catch (err) {
            alert('Failed to update status');
        }
    };

    useEffect(() => {
        fetchData();
    }, [user]);

    const handleCreateJob = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await API.post('/jobs', {
                ...newJob,
                requirements: newJob.requirements.split(',').map(r => r.trim())
            });
            setShowModal(false);
            setNewJob({ title: '', company: '', location: '', type: 'Full-time', description: '', requirements: '' });
            fetchData();
        } catch (err) {
            alert('Failed to post job');
        }
    };

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                        Welcome back, {user?.name}
                    </h1>
                    <p style={{ color: 'var(--text-muted)' }}>
                        {user?.role === 'recruiter'
                            ? `You have ${jobs.length} active job postings.`
                            : `You have ${applications.length} active applications and ${savedJobs.length} saved jobs.`}
                    </p>
                </div>
                {user?.role === 'recruiter' && (
                    <button onClick={() => setShowModal(true)} className="btn btn-primary">
                        <Plus size={20} /> Post New Job
                    </button>
                )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div
                    onClick={() => setActiveTab('primary')}
                    className={`glass-card ${activeTab === 'primary' ? 'active-tab-card' : ''}`}
                    style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', border: activeTab === 'primary' ? '1px solid var(--primary)' : '1px solid var(--border)' }}
                >
                    <div style={{ padding: '0.8rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderRadius: '12px' }}>
                        <Briefcase size={24} />
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user?.role === 'recruiter' ? 'Your Job Postings' : 'Applied Jobs'}</h4>
                        <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>{user?.role === 'recruiter' ? jobs.length : applications.length}</p>
                    </div>
                </div>
                {user?.role === 'candidate' ? (
                    <div
                        onClick={() => setActiveTab('saved')}
                        className={`glass-card ${activeTab === 'saved' ? 'active-tab-card' : ''}`}
                        style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', border: activeTab === 'saved' ? '1px solid var(--primary)' : '1px solid var(--border)' }}
                    >
                        <div style={{ padding: '0.8rem', background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899', borderRadius: '12px' }}>
                            <Save size={24} />
                        </div>
                        <div>
                            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Saved Jobs</h4>
                            <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>{savedJobs.length}</p>
                        </div>
                    </div>
                ) : (
                    <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ padding: '0.8rem', background: 'rgba(34, 211, 238, 0.1)', color: 'var(--accent)', borderRadius: '12px' }}>
                            <Users size={24} />
                        </div>
                        <div>
                            <h4 style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Total Applications</h4>
                            <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>-</p>
                        </div>
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem' }}>
                    {activeTab === 'primary' && (user?.role === 'recruiter' ? 'All Postings' : 'Applied Jobs')}
                    {activeTab === 'saved' && 'Your Bookmarked Jobs'}
                    {activeTab === 'applications' && `Applications for ${jobs.find(j => j._id === selectedJobId)?.title}`}
                </h3>
                {activeTab === 'applications' && (
                    <button onClick={() => setActiveTab('primary')} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                        Back to Postings
                    </button>
                )}
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '5rem' }}>
                    <div className="loader" style={{ border: '4px solid rgba(255,255,255,0.1)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto' }}></div>
                </div>
            ) : (
                <div className="glass-card" style={{ overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ background: 'rgba(255, 255, 255, 0.05)', borderBottom: '1px solid var(--border)' }}>
                                <th style={{ padding: '1rem 1.5rem' }}>{user?.role === 'recruiter' && activeTab === 'primary' ? 'Title' : activeTab === 'applications' ? 'Applicant' : 'Job'}</th>
                                <th style={{ padding: '1rem 1.5rem' }}>{activeTab === 'applications' ? 'Resume' : 'Location/Company'}</th>
                                <th style={{ padding: '1rem 1.5rem' }}>Date</th>
                                <th style={{ padding: '1rem 1.5rem' }}>Status/Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Candidate: Applied Jobs */}
                            {user?.role === 'candidate' && activeTab === 'primary' && applications.map((app: any) => (
                                <tr key={app._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <div style={{ fontWeight: '600' }}>{app.job?.title}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{app.job?.type}</div>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{app.job?.company}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <span className={`badge ${app.status === 'accepted' ? 'badge-green' :
                                            app.status === 'rejected' ? 'badge-red' :
                                                app.status === 'reviewed' ? 'badge-yellow' : 'badge-blue'
                                            }`}>
                                            {app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {/* Candidate: Saved Jobs */}
                            {user?.role === 'candidate' && activeTab === 'saved' && savedJobs.map((job: any) => (
                                <tr key={job._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <Link to={`/jobs/${job._id}`} style={{ color: 'white', textDecoration: 'none', fontWeight: '600' }}>{job.title}</Link>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{job.type}</div>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{job.company}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(job.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <Link to={`/jobs/${job._id}`} className="btn btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', textDecoration: 'none' }}>Apply Now</Link>
                                    </td>
                                </tr>
                            ))}

                            {/* Recruiter: Job Postings */}
                            {user?.role === 'recruiter' && activeTab === 'primary' && jobs.map((job: any) => (
                                <tr key={job._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <div style={{ fontWeight: '600' }}>{job.title}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{job.type}</div>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)' }}>{job.location}</td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(job.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <button onClick={() => fetchJobApplications(job._id)} className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            View Apps <ChevronRight size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {/* Recruiter: Job Applications */}
                            {user?.role === 'recruiter' && activeTab === 'applications' && jobApplications.map((app: any) => (
                                <tr key={app._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <div style={{ fontWeight: '600' }}>{app.applicant?.name}</div>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{app.applicant?.email}</div>
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        {app.resumeLink ? (
                                            <a href={app.resumeLink} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', fontSize: '0.9rem' }}>
                                                View Resume <ExternalLink size={14} />
                                            </a>
                                        ) : 'No resume'}
                                    </td>
                                    <td style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem 1.5rem' }}>
                                        <select
                                            value={app.status}
                                            onChange={(e) => handleUpdateStatus(app._id, e.target.value)}
                                            style={{ padding: '0.4rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '8px', color: 'white', fontSize: '0.8rem' }}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="reviewed">Reviewed</option>
                                            <option value="accepted">Accepted</option>
                                            <option value="rejected">Rejected</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}

                            {((activeTab === 'primary' && (user?.role === 'recruiter' ? jobs.length : applications.length) === 0) ||
                                (activeTab === 'saved' && savedJobs.length === 0) ||
                                (activeTab === 'applications' && jobApplications.length === 0)) && (
                                    <tr>
                                        <td colSpan={4} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                            Nothing found here.
                                        </td>
                                    </tr>
                                )}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal for Recruiter */}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, padding: '2rem' }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '600px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Post a New Job</h3>
                        <form onSubmit={handleCreateJob}>
                            <div className="input-group">
                                <label>Job Title</label>
                                <input type="text" placeholder="e.g. Senior Backend Engineer" value={newJob.title} onChange={(e) => setNewJob({ ...newJob, title: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <label>Company Name</label>
                                <input type="text" placeholder="e.g. Acme Inc" value={newJob.company} onChange={(e) => setNewJob({ ...newJob, company: e.target.value })} required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="input-group">
                                    <label>Location</label>
                                    <input type="text" placeholder="e.g. Remote" value={newJob.location} onChange={(e) => setNewJob({ ...newJob, location: e.target.value })} required />
                                </div>
                                <div className="input-group">
                                    <label>Job Type</label>
                                    <select value={newJob.type} onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}>
                                        <option value="Full-time">Full-time</option>
                                        <option value="Part-time">Part-time</option>
                                        <option value="Contract">Contract</option>
                                        <option value="Internship">Internship</option>
                                    </select>
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Description</label>
                                <textarea rows={4} style={{ width: '100%', padding: '0.8rem', background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white' }}
                                    value={newJob.description} onChange={(e) => setNewJob({ ...newJob, description: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <label>Requirements (comma separated)</label>
                                <input type="text" placeholder="e.g. TypeScript, Express, MongoDB" value={newJob.requirements} onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })} required />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Post Job</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
