// /src/components/dashboard/MetricCard.js
import React from "react";

function MetricCard({ title, total = 0, cork = 0, limerick = 0, icon, accentClass = "" }) {
  return (
    <div className={`card shadow-sm h-100 ${accentClass}`}>
      <div className="card-body d-flex flex-column justify-content-between">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="card-title mb-0">{title}</h5>
          {icon && <span>{icon}</span>}
        </div>

        <div className="mb-2">
          <div className="h3 mb-0">{total}</div>
          <small className="text-muted">Total</small>
        </div>

        <div className="d-flex justify-content-between mt-2">
          <div>
            <div className="fw-semibold">{cork}</div>
            <small className="text-muted">Cork</small>
          </div>
          <div>
            <div className="fw-semibold">{limerick}</div>
            <small className="text-muted">Limerick</small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MetricCard;
9
