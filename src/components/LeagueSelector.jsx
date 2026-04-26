import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Button from 'react-bootstrap/Button';

export default function LeagueSelector({ leagues, active, onSelect }) {
  return (
    <div className="text-center">
      <ButtonGroup className="league-selector flex-wrap">
        {leagues.map(l => (
          <Button
            key={l.code}
            variant={l.code === active ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => onSelect(l.code)}
          >
            {l.name}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
}
