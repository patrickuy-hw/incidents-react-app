import fakeApi from '../../../js/fake-api';

const PRIORITY_LABELS = {
  1: 'High',
  2: 'Medium',
  3: 'Low'
};

export const fetchIncidents = async () => {
  const locations = await fakeApi.getLocations();

  const incidentsByLocation = await Promise.all(
    locations.map(async (location) => {
      const incidents = await fakeApi.getIncidentsByLocationId(location.id);

      return incidents.map((incident) => ({
        ...incident,
        locationName: location.name
      }));
    })
  );

  const flattened = incidentsByLocation.flat();
  const deduped = dedupeById(flattened);

  const enriched = deduped.map(mapIncidentFields);

  return sortIncidents(enriched);
};

//field mapping
const mapIncidentFields = (incident) => ({
  ...incident,
  priorityLabel: PRIORITY_LABELS[incident.priority] ?? 'Unknown',
  dateTime: formatDateTime(incident.datetime)
});

//remove duplicates based on incident id
const dedupeById = (incidents) => {
  const map = new Map();
  incidents.forEach((incident) => {
    map.set(incident.id, incident);
  });
  return Array.from(map.values());
};

//sorting
const sortIncidents = (incidents) =>
  incidents.sort((a, b) => {
    if (a.priority !== b.priority) {
      return a.priority - b.priority; // priority ASC
    }
    return new Date(b.datetime) - new Date(a.datetime); // datetime DESC
  });

const formatDateTime = (isoString) =>
  new Date(isoString).toLocaleString('en-US', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
