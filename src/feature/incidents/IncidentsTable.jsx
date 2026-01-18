import IncidentRow from './IncidentRow';
import {
  Table,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from './Incidents.styles';

const IncidentsTable = ({ incidents }) => {
  return (
    <Table>
      <TableHead>
        <tr>
          <TableHeader />
          <TableHeader>Date and Time</TableHeader>
          <TableHeader>ID</TableHeader>
          <TableHeader>Location Name</TableHeader>
          <TableHeader>Incident Name</TableHeader>
          <TableHeader>Description</TableHeader>
        </tr>
      </TableHead>

      <tbody>
        {incidents.length === 0 && (
          <TableRow>
            <TableCell colSpan="5">No incidents found</TableCell>
          </TableRow>
        )}

        {incidents.map((incident) => (
          <IncidentRow
            key={incident.id}
            incident={incident}
            variant="table"
          />
        ))}
      </tbody>
    </Table>
  );
};

export default IncidentsTable;
