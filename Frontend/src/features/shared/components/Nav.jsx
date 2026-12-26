import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import UserProfile from "./UserProfile";

const Nav = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="nav-bar">
      <p>Instagram</p>
      {loading ? null : !user ? (
        <button
          onClick={() => {
            navigate("/login");
          }}
          className="button primary-button"
        >
          Login
        </button>
      ) : (
        <UserProfile />
      )}
    </nav>
  );
};

export default Nav;
