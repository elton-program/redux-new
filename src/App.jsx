import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { User } from "./redux/userApi";
import "./App.css";

const App = () => {
  const dispatch = useDispatch();

  const { data, isLoading, isError } = useSelector((state) => state.users);

  console.log(data, isError, isLoading);

  useEffect(() => {
    dispatch(User());
  }, []);

  return (
    <div className="div">
      {isLoading ? <h1>Loading...</h1> : null}
      {isError ? <h1>{isError.message}</h1> : null}
      {data.map((item) => (
        <div className="minidiv" key={item.id}>
          <h2>User {item.id}</h2>
          <h4 className="h1">Firstname: {item.name.firstname}</h4>
          <h4 className="h1">Lastname: {item.name.lastname}</h4>
          <h4 className="h1">Username: {item.username}</h4>
          <h4 className="h1">Email: {item.email}</h4>
        </div>
      ))}
    </div>
  );
};

export default App;
