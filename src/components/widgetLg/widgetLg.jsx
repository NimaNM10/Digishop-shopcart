import React from 'react'
import { trans } from "../../datas.js"

import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import ListGroup from 'react-bootstrap/ListGroup';

import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
export default function WidgetLg(users) {
 const peoples = users

 const Button = ({ type }) => {
  return <button className={'widgetBtn' + type}>{type}</button>
 }

 return (

  < CardGroup className='card3' >
   <Card className='homeCards' >
    <Card.Title style={{ margin: '1%' }}>Latest Transaction</Card.Title>

    <Card.Body className='loginCard'>
     <Card.Title>Customer</Card.Title>
     <Card.Title>Data</Card.Title>
     <Card.Title>Amount</Card.Title>
     <Card.Title>Status</Card.Title>
    </Card.Body>
    {trans.map((peoples) => (

     <Card.Body className='loginCard'>

      <Card.Text style={{flex:'1.3'}}>
       {peoples.customer}
       <img
        alt="#"
        src="klipartz.com.png"
        width="50"
        height="30"
        className="d-inline-block align-top"
       /></Card.Text>
      <Card.Text>
       {peoples.data}
      </Card.Text>
      <Card.Text>
       {peoples.amount}
      </Card.Text>
      <Button type={peoples.status}>
      </Button>
     </Card.Body>
    ))}

   </Card>
  </CardGroup >

 )
}
