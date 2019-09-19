import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';

import Dashboard from 'react-icons/lib/md/dashboard';
import Inventory from 'react-icons/lib/fa/dropbox';
import Shipping from 'react-icons/lib/md/local-shipping';
import People from 'react-icons/lib/fa/group';

import { connect } from 'react-redux';
import { toggleFolder } from '../../../services/ui/sidebar/actions.js';

import SidebarHeader from './SidebarHeader/SidebarHeader';
import SidebarFooter from './SidebarFooter/SidebarFooter';
import SidebarFolder from './SidebarFolder/SidebarFolder';
import SidebarItem from './SidebarItem/SidebarItem';
import './Sidebar.css';

class Sidebar extends Component {
  render() {
    return (
      <div className='Sidebar'>
        <SidebarHeader/>

        <div id='sb-buttons'>
          <SidebarItem text='Dashboard' path='/dashboard' icon={<Dashboard />} />
          <SidebarFolder
            text='Inventory'
            icon={<Inventory />}
            openFolder={() => { this.props.toggleFolder('inventory'); }}
            open={this.props.sidebar.inventory}
          />
          {
            !this.props.sidebar.inventory ? null :
              <div>
                <SidebarItem text='Products' path='/products' folder />
                <SidebarItem text='Listings' path='/listings' folder />
                <SidebarItem text='Brands' path='/brands' folder />
              </div>
          }

          <SidebarFolder
            text='Shipping'
            icon={<Shipping />}
            openFolder={() => { this.props.toggleFolder('shipping'); }}
            open={this.props.sidebar.shipping}
          />
          {
            !this.props.sidebar.shipping ? null :
              <div>
                <SidebarItem text='Orders' path='/orders' folder />
                <SidebarItem text='Inbound Shipments' path='/inbound' folder />
                <SidebarItem text='Outbound Shipments' path='/outbound' folder />
              </div>
          }

          <SidebarFolder
            text='People'
            icon={<People />}
            openFolder={() => { this.props.toggleFolder('people'); }}
            open={this.props.sidebar.people}
          />
          {
            !this.props.sidebar.people ? null :
              <div>
                <SidebarItem text='Users' path='/users' folder />
                <SidebarItem text='Sellers' path='/sellers' folder />
              </div>
          }
        </div>

        <SidebarFooter/>
      </div>
    );
  }
}

Sidebar.propTypes = {
  toggleFolder: PropTypes.func.isRequired,
  sidebar: PropTypes.shape({
    inventory: PropTypes.bool.isRequired,
    shipping: PropTypes.bool.isRequired,
    people: PropTypes.bool.isRequired,
  }),
};

const mapStateToProps = state => ({
  sidebar: state.ui.sidebar,
});

const mapDispatchToProps = dispatch => ({
  toggleFolder: (folder) => { dispatch(toggleFolder(folder)); },
});

export default withRouter(
  connect(
    mapStateToProps,
    mapDispatchToProps,
  )(Sidebar)
);
