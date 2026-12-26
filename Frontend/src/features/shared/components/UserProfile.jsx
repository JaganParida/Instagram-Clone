import { useAuth } from "../../auth/hooks/useAuth";

const UserProfile = () => {
  const { user } = useAuth();
  return (
    <div className="user">
      <div className="img-wrapper">
        <img src={user.profileimg} alt="user_profileImg" />
      </div>

      <p>{user.username}</p>
    </div>
  );
};

export default UserProfile;
