import React, { PureComponent } from "react";
import PropTypes from "prop-types";
import "./index.css";

class ShipmentDetail extends PureComponent {
  render() {
    const { details } = this.props;
    return (
      <div className={"shipment-details"}>
        <div className={"shipment-detail"}>
          <p>
            <a href={details.tracking_url_provider} target={"blank"}>
              Tracking # {details.tracking_number}
            </a>
          </p>
          <p>
            <a href={details.label_url} target={"blank"}>
              View Label
            </a>
          </p>
        </div>
      </div>
    );
  }
}

ShipmentDetail.propTypes = {
  details: PropTypes.shape({
    tracking_url_provider: PropTypes.string.isRequired,
    label_url: PropTypes.string.isRequired
  })
};

export default ShipmentDetail;
