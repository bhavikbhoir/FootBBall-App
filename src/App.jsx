import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import NavBar from './components/NavBar';
import LeagueSelector from './components/LeagueSelector';
import Standings from './components/Standings';
import TopScorers from './components/TopScorers';
import Fixtures from './components/Fixtures';
import Results from './components/Results';
import Footer from './components/Footer';
import { LEAGUES, DEFAULT_LEAGUE } from './constants/leagues';
import { fetchStandings, fetchScorers, fetchMatches } from './api/football';

export default function App() {
  const [leagueCode, setLeagueCode] = useState(() => localStorage.getItem('league') || DEFAULT_LEAGUE);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true');
  const [standings, setStandings] = useState([]);
  const [scorers, setScorers] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const league = LEAGUES.find(l => l.code === leagueCode) || LEAGUES[0];

  useEffect(() => {
    document.body.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('league', leagueCode);
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchStandings(leagueCode)
      .then(({ table, matchday }) => {
        if (cancelled) return;
        setStandings(table);

        return Promise.all([
          fetchScorers(leagueCode),
          fetchMatches(leagueCode, matchday),
          matchday > 1 ? fetchMatches(leagueCode, matchday - 1) : Promise.resolve([]),
        ]);
      })
      .then(data => {
        if (cancelled || !data) return;
        const [sc, current, prev] = data;
        setScorers(sc);

        const played = current.filter(m => m.status === 'FINISHED');
        const upcoming = current.filter(m => m.status !== 'FINISHED');
        setFixtures(upcoming);
        setResults(played.length ? played : prev.filter(m => m.status === 'FINISHED'));
        setLoading(false);
      })
      .catch(err => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });

    return () => { cancelled = true; };
  }, [leagueCode]);

  return (
    <div className="app">
      <NavBar darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />
      <Container className="py-4">
        <LeagueSelector leagues={LEAGUES} active={leagueCode} onSelect={setLeagueCode} />

        {error && <div className="alert alert-danger mt-3">{error}</div>}

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            <Standings data={standings} leagueName={league.name} />
            <div className="row mt-4">
              <div className="col-md-4">
                <TopScorers data={scorers} />
              </div>
              <div className="col-md-4">
                <Fixtures data={fixtures} />
              </div>
              <div className="col-md-4">
                <Results data={results} />
              </div>
            </div>
          </>
        )}
      </Container>
      <Footer />
    </div>
  );
}
