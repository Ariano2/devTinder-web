const UserCard = ({ user, actions }) => {
  const { firstName, lastName, username, photoUrl, about } = user;
  return (
    <div className="card bg-base-300 w-96 shadow-xl">
      <figure>
        <img src={photoUrl} alt="Please provide a valid photoUrl" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName + ' ' + lastName}</h2>
        {username && <p className="opacity-70">@{username}</p>}
        {about && <p>{about}</p>}
        {actions && (
          <div className="card-actions my-6 justify-around flex font-semibold">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserCard;
