import IncidentRow from './IncidentRow';
import { List } from './Incidents.styles';

const IncidentsList = ({ incidents }) => {
  return (
    <List>
      {incidents.length === 0 && (
        <li>No incidents found</li>
      )}

      {incidents.map((incident) => (
        <IncidentRow
          key={incident.id}
          incident={incident}
          variant="list"
        />
      ))}
    </List>
  );
};

export default IncidentsList;
