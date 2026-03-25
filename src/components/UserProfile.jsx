function UserProfile({ username, age, isAdmin = false }) {
    return (
      <div className="card">
        <h3>{username}</h3>
        <p>Age: {age}</p>
        <p>{isAdmin ? "Admin User" : "Regular User"}</p>
      </div>
    )
  }
  export default UserProfile
  