import Table from 'react-bootstrap/Table';

export default function Standings({ data, leagueName }) {
  if (!data.length) return null;

  return (
    <div className="standings-card mt-3">
      <h4 className="standings-title">{leagueName} Standings</h4>
      <div className="table-responsive">
        <Table striped hover size="sm" className="standings-table mb-0">
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th title="Played">P</th>
              <th title="Wins">W</th>
              <th title="Draws">D</th>
              <th title="Losses">L</th>
              <th title="Goals For">GF</th>
              <th title="Goals Against">GA</th>
              <th title="Goal Difference">GD</th>
              <th title="Points">Pts</th>
            </tr>
          </thead>
          <tbody>
            {data.map(t => (
              <tr key={t.team.id}>
                <td>{t.position}</td>
                <td className="team-cell">
                  <img src={t.team.crest} alt="" width={20} height={20} className="me-2" />
                  {t.team.shortName || t.team.name}
                </td>
                <td>{t.playedGames}</td>
                <td>{t.won}</td>
                <td>{t.draw}</td>
                <td>{t.lost}</td>
                <td>{t.goalsFor}</td>
                <td>{t.goalsAgainst}</td>
                <td>{t.goalDifference}</td>
                <td className="fw-bold">{t.points}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
}
