import React, { createContext, useContext, useEffect, useState } from "react";
import { Card, Button } from "antd";
import "./CourseList.css";
import axios from "axios";
import Table from "../Shopcard/tb";
import Home from "../Home";
import { setGlobalState, useGlobalState } from "../dashboard";



const CardInfoContext = React.createContext({})
var newState;

// const initialState = {count:0}
// const{ useGlobalState } = createGlobalState(initialState )


const CardProvider = (props) => {


  return (
    <CardInfoContext.Provider value={'yashwksa'} key={1 + 1}>
      {props.children}
    </CardInfoContext.Provider>

  )
}

export const UseCardInfo = () => React.useContext(CardInfoContext)


const CourseList = () => {
  const [list] = useGlobalState('list')
  const [title] = useGlobalState('title')
  const [price] = useGlobalState('price')
  const [image] = useGlobalState('image')
  const [keyId] = useGlobalState('keyId')

  const { Meta } = Card;
  const base = "https://api.unsplash.com/photos/?client_id=s5nTThHPsTszPIQzYq7TBpJmlbRY0GWX6pvY_uQmVbA";
  const [cardList, setCardList] = useState([]);


  const GetCards = async () => {
    await axios({
      method: "GET",
      url: base,
    })
      .then((res) => {
        console.log(res.data);
        setCardList(res.data);
        console.log(newState);
      })
      .catch((err) => {
        console.log("err", err);
      });
  };

  useEffect(() => {
    GetCards();
    newState = cardList
    console.log(newState);
  }, []);

  const submitKey = (ids,key) => {
    var { urls, likes, item, id, user } = ids

    setGlobalState('title', [...title,user.id])
    setGlobalState('price', [...price, likes])
    setGlobalState('image', [...image,urls.small])
    setGlobalState('keyId', [...keyId,key])
    // setGlobalState({...keyId, [e.target.name]: e.target.value});
    console.group('submit')
    console.log(title);
    console.log(image);
    console.log(price);
    console.log(keyId);
    console.log(list);
    console.log(list[0]);
    console.log(list[1]);
    console.log(list[0].c1);

    console.groupEnd()
    const newCard = [{
      card1:user.id,
      card2:likes,
      card3:urls.small,
      card4:key
    }]
    setGlobalState('list', [...list,newCard])
    // console.log(list[0].c2);
    // list.map(user =>
    //   console.log(user.c1))
  }



  return (
    <div>
      <div className="header p-4">
        <h2> لیست </h2>
      </div>
      <div className="list p-4 d-flex flex-wrap">
        {cardList.slice(0, 8).map((item, key) => (
          <Card
            key={item.id}
            className="card-size m-2 "
            hoverable
            cover={<img height={150} alt="example" src={item.urls.small} />}>
            <div className="text-center">
              <a href="#" >{key + 1}</a><br />
              <a href="#" >{item.user.name}</a>
              <Meta title={item.title} description={item.url} />
              <Button type="primary" className="mt-3 block" onClick={() => submitKey(item,key)}>
                اضافه

              </Button>
            </div>
          </Card>
        ))}

      </div>
    </div>
  );
};
export default CourseList;
export { CardProvider }