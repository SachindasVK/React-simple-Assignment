import React from "react";
const ProfileCard = ({ name, email }) => {
  return (
    <div>
      <h1>{name}</h1>
      <p>{email}</p>
    </div>
  );
};

const App = () => {
  const data = [
    { id: 1, name: "Leanne Graham", email: "LeanneGraham@gmailabc.com" },
    { id: 2, name: "Ervin Howell", email: "ervinhowellabc@gmail.com" },
  ];
  return (
    <div>
      {data.map((user) => (
        <ProfileCard key={user.id} name={user.name} email={user.email} />
      ))}
    </div>
  );
};
export default App;
