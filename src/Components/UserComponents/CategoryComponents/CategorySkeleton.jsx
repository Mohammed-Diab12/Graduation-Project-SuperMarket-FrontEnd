import React from "react";

function CategorySkeleton({ count = 8 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-img shimmer" />
          <div className="skeleton-line shimmer" style={{ width: "80%" }} />
          <div className="skeleton-line shimmer" style={{ width: "50%" }} />
          <div className="skeleton-line shimmer" style={{ width: "65%" }} />
          <div className="skeleton-btn shimmer" />
        </div>
      ))}
    </>
  );
}

export default CategorySkeleton;
