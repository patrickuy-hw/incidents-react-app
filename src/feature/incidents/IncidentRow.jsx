import {
  ListItem,
  ListMeta,
  ListTitle,
  TableCell,
  TableRow
} from './Incidents.styles';
import PriorityIcon from './PriorityIcon';

const IncidentRow = ({ incident, variant }) => {
  const {
    id,
    name,
    dateTime,
    priorityLabel,
    locationName,
    description
  } = incident;

  if (variant === 'list') {
    return (
      <ListItem>
        <ListMeta><PriorityIcon priority={incident.priority} /> {dateTime}</ListMeta>
        <ListMeta>{locationName}</ListMeta>
        <ListTitle>{name}</ListTitle>
        <ListTitle>{priorityLabel}</ListTitle>
        <ListTitle>{description}</ListTitle>
      </ListItem>
    );
  }

  return (
    <TableRow>
      <TableCell>
        <PriorityIcon priority={incident.priority} />
      </TableCell>
      <TableCell>{dateTime}</TableCell>
      <TableCell>{id}</TableCell>
      <TableCell>{locationName}</TableCell>
      <TableCell>{name}</TableCell>
      <TableCell>{description}</TableCell>
    </TableRow>
  );
};

export default IncidentRow;
