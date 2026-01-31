import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import { MapPin, Briefcase, Calendar, CheckCircle2, ChevronLeft, Send, Loader2 } from 'lucide-react';

const JobDetail = () => {
    const { id } = useParams();
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [applied, setApplied] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const { data } = await API.get(`/jobs/${id}`);
                setJob(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleApply = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setApplying(true);
        try {
            await API.post('/applications', { jobId: id, resumeLink: 'https://example.com/resume.pdf' });
            setApplied(true);
        } catch (err) {
            alert('Application failed. You might have already applied.');
        } finally {
            setApplying(false);
        }
    };

    if (loading) return <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>Loading...</div>;
    if (!job) return <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>Job not found</div>;

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '2rem' }}>
                <ChevronLeft size={20} /> Back to jobs
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '3rem' }}>
                <div>
                    <div style={{ marginBottom: '2.5rem' }}>
                        <span className="badge badge-blue" style={{ marginBottom: '1rem' }}>{job.type}</span>
                        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '0.5rem' }}>{job.title}</h1>
                        <p style={{ fontSize: '1.5rem', color: 'var(--primary)', fontWeight: '600' }}>{job.company}</p>
                    </div>

                    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '3rem', padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
                            <MapPin size={20} color="var(--primary)" /> <span>{job.location}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
                            <Briefcase size={20} color="var(--primary)" /> <span>{job.location === 'Remote' ? 'Remote' : 'On-site'}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-muted)' }}>
                            <Calendar size={20} color="var(--primary)" /> <span>Posted {new Date(job.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div style={{ marginBottom: '3rem' }}>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Description</h2>
                        <p style={{ color: 'var(--text-muted)', whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>{job.description}</p>
                    </div>

                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Requirements</h2>
                        <ul style={{ listStyle: 'none' }}>
                            {job.requirements.map((req: string, i: number) => (
                                <li key={i} style={{ display: 'flex', gap: '0.8rem', marginBottom: '0.8rem', color: 'var(--text-muted)' }}>
                                    <CheckCircle2 size={20} color="var(--success)" style={{ minWidth: '20px' }} /> {req}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div>
                    <div className="glass-card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Ready to apply?</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '0.9rem' }}>
                            Ensure your profile is up to date. Your profile will be shared with {job.company}.
                        </p>

                        {applied ? (
                            <div style={{ textAlign: 'center', color: 'var(--success)', fontWeight: '600', padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
                                <CheckCircle2 size={32} style={{ margin: '0 auto 0.5rem', display: 'block' }} />
                                Application Sent!
                            </div>
                        ) : user?.role === 'recruiter' ? (
                            <p style={{ color: 'var(--error)', fontSize: '0.85rem' }}>Recruiters cannot apply for jobs.</p>
                        ) : (
                            <button
                                onClick={handleApply}
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '1rem' }}
                                disabled={applying}
                            >
                                {applying ? <Loader2 className="animate-spin" size={20} /> : <><Send size={18} /> Apply Now</>}
                            </button>
                        )}

                        <p style={{ marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                            Average response time: 2-3 days
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetail;
