import React, { Component } from "react";
import PropTypes from "prop-types";
import DeleteButton from "./deleteButton";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import "./styles.css";

// programmatic styling
const getItemStyle = (isDragging, draggableStyle) => ({
  ...draggableStyle
});

class ProductProfileWidgetView extends Component {
  render() {
    return (
      <div className="widget-wrapper">
        <DragDropContext onDragEnd={this.props.onDragEnd}>
          <Droppable direction="horizontal" droppableId="droppable">
            {(provided, snapshot) => (
              <div ref={provided.innerRef} className="photos-list-style">
                {this.props.items.map((item, index) => (
                  <Draggable key={item} draggableId={item} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={getItemStyle(
                          snapshot.isDragging,
                          provided.draggableProps.style
                        )}
                      >
                        <img className="list-item" src={item} alt="product" />
                        <DeleteButton
                          id={item}
                          deleteImage={this.props.deleteImage}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    );
  }
}

ProductProfileWidgetView.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
  onDragEnd: PropTypes.func.isRequired,
  deleteImage: PropTypes.func.isRequired
};

export default ProductProfileWidgetView;
