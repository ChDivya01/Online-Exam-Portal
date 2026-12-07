function Navbar({ token, setPage, handleLogout }) {
  return (
    <div className="top-bar">
      <h2>Online Examination Portal</h2>
      <div>
        {!token ? (
          <>
            <button onClick={() => setPage("auth")}>Student Portal</button>
            <button onClick={() => setPage("adminLogin")}>Admin Portal</button>
          </>
        ) : (
          <button className="danger-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;
