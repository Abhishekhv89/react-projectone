const RestroHeader = () => {
  return (
    <>
      <div className="restro-header">
        <div className="logo">
          <img
            src="https://i.pinimg.com/736x/b0/1e/69/b01e69dfd04399324803c453b0fb9029.jpg"
            width="200px"
            height="200px"
          />
        </div>
        <div className="header-text-content">This is a Food Ordering App</div>

        <div className="navlinks">
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default RestroHeader;
