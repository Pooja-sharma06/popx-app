import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Register Page</h1>

      <button onClick={() => navigate("/account")}>
        Create Account
      </button>
    </div>
  );
}

export default Register;