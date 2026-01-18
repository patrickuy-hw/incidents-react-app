import { useEffect, useState } from 'react';
import useWindowWidth from '../../hooks/useWindowWidth';
import IncidentsList from './IncidentsList';
import IncidentsTable from './IncidentsTable';
import { fetchIncidents } from './services/incidents.service';

import {
  IncidentsWrapper,
  Title
} from './Incidents.styles';

const IncidentsContainer = () => {
  const width = useWindowWidth();
  const isMobile = width < 600;

  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadIncidents = async () => {
      try {
        const data = await fetchIncidents();
        setIncidents(data);
      } catch (err) {
        setError('Failed to load incidents');
      } finally {
        setLoading(false);
      }
    };

    loadIncidents();
  }, []);

  if (loading) {
    return <IncidentsWrapper>Loading incidents…</IncidentsWrapper>;
  }

  if (error) {
    return <IncidentsWrapper>{error}</IncidentsWrapper>;
  }

  return (
    <IncidentsWrapper>
      <Title>Incidents</Title>

      {isMobile ? (
        <IncidentsList incidents={incidents} />
      ) : (
        <IncidentsTable incidents={incidents} />
      )}
    </IncidentsWrapper>
  );
};

export default IncidentsContainer;
