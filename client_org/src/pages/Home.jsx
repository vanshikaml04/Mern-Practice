import React from "react";
import { useAuth } from "../store/Auth";

const Home = () => {
  const { user } = useAuth();
  return (
    <div>
      <h1>Backend MERN Project--{user ? user.username : `to the website`}</h1>
      <p>
        This is a simple MERN backend project built using Node.js, Express, and
        MongoDB.
      </p>
      <p>
        The project focuses on implementing backend operations such as API
        creation, database connectivity, and CRUD operations.
      </p>
      <p>
        It is created to understand core backend concepts like routing,
        controllers, and data handling.
      </p>
    </div>
  );
};

export default Home;
