// src/pages/GitHub.jsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionTitle from '../components/SectionTitle';

const GH_USERNAME = 'Vijay07012006';

export default function GitHub() {
  const [profile, setProfile] = useState(null);
  const [repos,   setRepos]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(false);
  useScrollReveal();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profRes, repoRes] = await Promise.all([
          axios.get(`https://api.github.com/users/${GH_USERNAME}`),
          axios.get(`https://api.github.com/users/${GH_USERNAME}/repos?per_page=12&sort=updated`),
        ]);
        setProfile(profRes.data);
        setRepos(Array.isArray(repoRes.data) ? repoRes.data : []);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);

  return (
    <section className="section-luxury">
      <div className="container">
        <SectionTitle eyebrow="Open Source" heading="GitHub Activity" subtext="Live data fetched directly from GitHub API using Axios." />

        {/* Loading */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border" style={{ color: 'var(--color-gold)', width: '2.5rem', height: '2.5rem' }} role="status"></div>
            <p style={{ color: 'var(--text-muted)', marginTop: '1rem', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.78rem' }}>
              Fetching GitHub Data...
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="glass-card p-5 text-center">
            <i className="fas fa-exclamation-triangle fa-3x mb-3" style={{ color: 'var(--color-gold)' }}></i>
            <p style={{ color: 'var(--text-secondary)' }}>Could not fetch GitHub data. Please visit directly:</p>
            <a href={`https://github.com/${GH_USERNAME}`} target="_blank" rel="noreferrer" className="btn-luxury-gold mt-3">
              <i className="fab fa-github me-2"></i>github.com/{GH_USERNAME}
            </a>
          </div>
        )}

        {/* Content */}
        {profile && (
          <>
            {/* Stats */}
            <div className="row g-3 mb-5">
              {[
                { n: profile.public_repos || 0, l: 'Repositories',  i: 'fa-code-fork'  },
                { n: profile.followers    || 0, l: 'Followers',     i: 'fa-user-plus'  },
                { n: profile.following    || 0, l: 'Following',     i: 'fa-users'      },
                { n: totalStars,               l: 'Total Stars',   i: 'fa-star'       },
              ].map((s) => (
                <div className="col-6 col-lg-3" key={s.l}>
                  <div className="glass-card text-center py-4 reveal-scale">
                    <i className={`fas ${s.i} mb-2`} style={{ color: 'var(--color-gold)', fontSize: '1.2rem', display: 'block' }}></i>
                    <div className="stat-number">{s.n}</div>
                    <div className="stat-label">{s.l}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Profile + Contribution Grid */}
            <div className="row g-4 mb-5">
              <div className="col-md-5">
                <div className="github-profile-box reveal">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="github-avatar">
                      <img src={profile.avatar_url} alt="GitHub avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-white)', fontWeight: 600 }}>{profile.name || GH_USERNAME}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>@{profile.login}</div>
                    </div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.87rem', lineHeight: '1.7', marginBottom: '1rem' }}>
                    {profile.bio || 'MERN Stack Developer | Building the web one component at a time.'}
                  </p>
                  {profile.location && (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '1rem' }}>
                      <i className="fas fa-map-marker-alt me-2" style={{ color: 'var(--color-gold)' }}></i>{profile.location}
                    </p>
                  )}
                  <a href={profile.html_url} target="_blank" rel="noreferrer" className="btn-luxury-gold" style={{ padding: '10px 20px', fontSize: '0.78rem' }}>
                    <i className="fab fa-github me-2"></i>View Full Profile
                  </a>
                </div>
              </div>

              <div className="col-md-7">
                <div className="glass-card-static p-4 reveal" style={{ height: '100%' }}>
                  <div className="section-eyebrow mb-3">Contribution Activity (Simulated)</div>
                  <div className="contribution-grid">
                    {Array.from({ length: 182 }).map((_, i) => {
                      const r = Math.random();
                      const opacity = r < 0.55 ? 0.04 : r < 0.72 ? 0.2 : r < 0.88 ? 0.5 : 1;
                      return (
                        <div
                          key={i}
                          className="contribution-cell"
                          style={{ background: `rgba(212,175,55,${opacity})` }}
                          title={`${Math.floor(r * 5)} contributions`}
                        ></div>
                      );
                    })}
                  </div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '1rem' }}>
                    <i className="fas fa-info-circle me-1"></i>Last 6 months activity visualization
                  </p>
                </div>
              </div>
            </div>

            {/* Repos */}
            <SectionTitle eyebrow="Repositories" heading="Recent Repositories" />
            <div className="row g-3">
              {repos.slice(0, 9).map((repo) => (
                <div className="col-md-6 col-lg-4" key={repo.id}>
                  <div className="repo-card reveal">
                    <div className="repo-name">
                      <i className="fas fa-code-branch me-2" style={{ fontSize: '0.78rem' }}></i>
                      {repo.name}
                    </div>
                    <div className="repo-desc">{repo.description || 'No description provided.'}</div>
                    <div className="repo-meta">
                      {repo.language && (
                        <span><span className="lang-dot"></span>{repo.language}</span>
                      )}
                      <span><i className="fas fa-star me-1"></i>{repo.stargazers_count}</span>
                      <span><i className="fas fa-code-fork me-1"></i>{repo.forks_count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
