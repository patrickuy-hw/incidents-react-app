import styled from 'styled-components';

import HighIcon from '../../img/alarm-high.svg';
import LowIcon from '../../img/alarm-low.svg';
import MediumIcon from '../../img/alarm-medium.svg';

const ICON_MAP = {
  1: {
    src: HighIcon,
    alt: 'High priority'
  },
  2: {
    src: MediumIcon,
    alt: 'Medium priority'
  },
  3: {
    src: LowIcon,
    alt: 'Low priority'
  }
};

const Icon = styled.img`
  width: 14px;
  height: 14px;
`;

const PriorityIcon = ({ priority }) => {
  const icon = ICON_MAP[priority];

  if (!icon) {
    return null;
  }
debugger;
  return <Icon src={icon.src} alt={icon.alt} />;
};

export default PriorityIcon;
