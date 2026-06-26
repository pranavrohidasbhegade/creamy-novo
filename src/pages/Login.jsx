function Login() {
  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2 className="mb-4">Login</h2>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
        />

        <button className="btn btn-warning w-100">
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;