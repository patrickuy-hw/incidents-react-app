import styled, { css } from 'styled-components';

// =====================
// COLOR VARIABLES
// =====================
const colors = {
  text: '#ffffff',
  background: '#303030',
  hoverRow: '#202020',
  tableHeadBg: '#404040',
  border: '#686868',
};

// =====================
// COMPONENTS
// =====================

export const IncidentsWrapper = styled.section`
  color: ${colors.text};
  background-color: ${colors.background};
`;

export const Title = styled.h2`
  font-size: 18px;
  font-weight: 600;
  margin: 0;
  padding: 16px;
`;

/* ===== TABLE ===== */
const hoverRow = css`
  &:hover {
    background-color: ${colors.hoverRow};
  }
`;

export const TableRow = styled.tr`
  ${hoverRow}
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

export const TableHead = styled.thead`
  background-color: ${colors.tableHeadBg};
`;

export const TableHeader = styled.th`
  text-align: left;
  padding: 12px;
  border-bottom: 1px solid ${colors.border};
  font-size: 13px;
  font-weight: 500;
`;

export const TableCell = styled.td`
  padding: 12px;
  border-bottom: 1px solid ${colors.border};
  font-size: 13px;
`;

/* ===== LIST ===== */

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const ListItem = styled.li`
  padding: 12px;
  border-bottom: 1px solid ${colors.border};
  ${hoverRow}
`;

/* ===== LIST ROW CONTENT ===== */

export const ListMeta = styled.div`
  font-size: 13px;
  margin-bottom: 4px;
`;

export const ListTitle = styled.div`
  font-size: 13px;
  margin: 4px 0;
`;
