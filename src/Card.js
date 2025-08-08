// Card.jsx

import "./Card.css";

export const Card = ({
  image1,
  title,
  subtitle,
  description,
  onGithub,
  onLinkedIn,
}) => (
  <div className="card">
    <img src={image1} alt={title} />

    <div>
      <h2>{title}</h2>
      <h3>{subtitle}</h3>
      <p>{description}</p>

      <div className="buttons">
        <button onClick={onGithub}>😺GitHub</button>
        <button onClick={onLinkedIn} className="primary">
          🔗LinkedIn
        </button>
      </div>
    </div>
  </div>
);
