import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Delete from 'react-icons/lib/md/delete';
import './styles.css';

class DeleteButton extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isHovered: false
    };
    this.handleDelete = this.handleDelete.bind(this);
    this.toggleHovered = this.toggleHovered.bind(this);
  }

  handleDelete() {
    const { deleteImage, id } = this.props;
    deleteImage(id);
  }

  toggleHovered() {
    this.setState(prevState => ({
      isHovered: !prevState.isHovered
    }));
  }

  render() {
    const { isHovered } = this.state;
    return (
      <div
        className="delete-button-container"
        style={{ backgroundColor: isHovered ? 'black' : 'white' }}
        onMouseEnter={this.toggleHovered}
        onMouseLeave={this.toggleHovered}
        onClick={this.handleDelete}
      >
        <Delete
          style={{
            backgroundColor: isHovered ? 'black' : 'white',
            color: isHovered ? '#ef492c' : 'black'
          }}
        />
      </div>
    );
  }
}

DeleteButton.propsTypes = {
  id: PropTypes.number.isRequired,
  deleteImage: PropTypes.func.isRequired
};

export default DeleteButton;
