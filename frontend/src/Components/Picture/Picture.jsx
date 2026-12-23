import React from "react";

const Picture = ({
  webp,
  jpg,
  png,
  alt = "",
  className,
  loading = "lazy",
  fetchPriority,
  width,
  height,
}) => (
  <picture>
    {webp ? <source srcSet={webp} type="image/webp" /> : null}
    {jpg ? <source srcSet={jpg} type="image/jpeg" /> : null}
    <img
      src={png || jpg || webp}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      width={width}
      height={height}
    />
  </picture>
);

export default Picture;
