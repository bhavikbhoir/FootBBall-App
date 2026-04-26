import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

export default function Results({ data }) {
  if (!data.length) return <Card className="fixture-card"><Card.Body className="text-muted">No recent results</Card.Body></Card>;

  return (
    <Card className="fixture-card">
      <Card.Header className="fw-bold">Results — MD {data[0]?.matchday}</Card.Header>
      <ListGroup variant="flush">
        {data.map(m => (
          <ListGroup.Item key={m.id} className="fixture-item">
            <small className="text-muted">{new Date(m.utcDate).toLocaleDateString()}</small>
            <div className="d-flex justify-content-between align-items-center">
              <span className="team-home">
                <img src={m.homeTeam.crest} alt="" width={18} height={18} className="me-1" />
                {m.homeTeam.shortName || m.homeTeam.name}
              </span>
              <span className="badge bg-dark mx-2">
                {m.score.fullTime.home} - {m.score.fullTime.away}
              </span>
              <span className="team-away">
                {m.awayTeam.shortName || m.awayTeam.name}
                <img src={m.awayTeam.crest} alt="" width={18} height={18} className="ms-1" />
              </span>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
}
