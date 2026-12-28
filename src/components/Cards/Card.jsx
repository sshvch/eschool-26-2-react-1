function Card({ title, description, backgroundColor, children }) {
  return (
    <div style={{ backgroundColor }}>
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </div>
  )
}

export default Card