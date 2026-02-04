export const Home = () => {
  return (
    <div className="home-container">
      <div className="visit-card">
        <h2 className="card-title">Peace Yoga Center</h2>
        <p className="card-subtitle">Yoga & Meditation</p>

        <hr />
        <img
          src="https://th.bing.com/th/id/OIP.oyV9Xut6SN-yofa2RtVSmAHaDw?w=350&h=177&c=7&r=0&o=7&pid=1.7&rm=3"
          alt="Yoga"
          className="visit-img"
        />
        <p>Address: 123, Harmony Street, Wellness City</p>
        <p>Street: Pushpii Nagar</p>
        <p>PHONE: +91 8778476855</p>
        <p>Email: yoga@peace.com</p>
        <hr />
        <p className="quote">
          “Stress free, calm your mind”
        </p>
      </div>
    </div>
  )
}
