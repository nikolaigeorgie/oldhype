import React, { PureComponent } from 'react';
import title from '../../../../assets/images/title.png';

import './SidebarHeader.css';

export default class SidebarHeader extends PureComponent {
  render() {
    return (
      <div className="SidebarHeader sb-no-select">
        <img src={title} alt="Hypremium" />
        <p id="sh-header">Administrator Panel</p>
      </div>
    );
  }
}
