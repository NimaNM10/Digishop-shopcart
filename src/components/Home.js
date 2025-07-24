import React, { useContext, useEffect } from "react";
import Content from "./content";
import CourseList from "./courseList/CourseList";
import axios from "axios";




const Home = (props) => {

  const GetCards = async () => {
    await axios({
      method: "GET",
      url: "#",
    })
      .then((res) => {
        // console.log(res.data);
      })
      .catch((err) => {
        console.log("err", err);
      });
  };


  useEffect(() => {
    GetCards();
  }, []);

  return (
    <div>
      <Content />
      <CourseList />
    </div>
  );
};

export default Home;
