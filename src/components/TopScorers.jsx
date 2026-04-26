import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

export default function TopScorers({ data }) {
  if (!data.length) return null;

  return (
    <Card className="fixture-card">
      <Card.Header className="fw-bold">Top Scorers</Card.Header>
      <ListGroup variant="flush">
        {data.map((s, i) => (
          <ListGroup.Item key={s.player.id} className="d-flex justify-content-between align-items-center">
            <div>
              <span className="text-muted me-2">{i + 1}.</span>
              <img src={s.team.crest} alt="" width={16} height={16} className="me-1" />
              {s.player.name}
            </div>
            <div>
              <span className="badge bg-primary me-1" title="Goals">{s.goals}G</span>
              {s.assists != null && <span className="badge bg-secondary" title="Assists">{s.assists}A</span>}
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Card>
  );
}
