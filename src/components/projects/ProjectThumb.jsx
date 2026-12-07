
export default function ProjectThumb({ project: p }) {
  return (
    <div className="thumb" style={{ '--tint': p.tint }}>
      <span className="big" aria-hidden="true">
        {p.displayName || p.name}
      </span>

      <div className="device" aria-hidden="true">
        {p.image ? (
          <img
            className="project-image"
            src={p.image}
            alt=""
          />
        ) : (
          <>
            <div className="sk" />
            <span className="lbl">Screenshot placeholder</span>
          </>
        )}
      </div>

      {p.device.includes('phone') ? (
        <div className="phone" aria-hidden="true" />
      ) : null}
    </div>
  )
}
