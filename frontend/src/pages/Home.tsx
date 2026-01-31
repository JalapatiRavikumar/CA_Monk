import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Zap, Target, Shield } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-page">
            <header style={{ padding: '8rem 0 6rem', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '1.5rem', background: 'linear-gradient(to right, #6366f1, #22d3ee)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Find Your Dream Job Today
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
                        The most advanced job portal for tech professionals. Connect with top startups and leading tech companies around the globe.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                        <Link to="/jobs" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                            Explore Jobs <ChevronRight size={20} />
                        </Link>
                        <Link to="/register" className="btn btn-outline" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                            Post a Job
                        </Link>
                    </div>
                </div>
            </header>

            <section style={{ padding: '6rem 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: '1.5rem' }}>
                                <Zap size={28} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Fast Applications</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Apply to multiple companies with just one click using your saved profile and resume.</p>
                        </div>
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(34, 211, 238, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', marginBottom: '1.5rem' }}>
                                <Target size={28} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Smart Matching</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Our AI algorithm matches your skills with the perfect job opportunities automatically.</p>
                        </div>
                        <div className="glass-card" style={{ padding: '2rem' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)', marginBottom: '1.5rem' }}>
                                <Shield size={28} />
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Secure Portal</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Your data is encrypted and secure. We value your privacy and professional reputation.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
