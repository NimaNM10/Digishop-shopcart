import React from 'react'
import {Logins} from "../../datas.js"

import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import ListGroup from 'react-bootstrap/ListGroup';

import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
export default function WidgetSm(users) {
 const peoples = users

 return (

  < CardGroup className='card3' style={{ flexShrink: '2' }}>
   <Card className='homeCards' >
    <Card.Title style={{ margin: '1%' }}>New Join Members</Card.Title>
    {Logins.map((peoples) => (
     <Card.Body className='loginCard'>
      <img
       alt="#"
       src="klipartz.com.png"
       width="50"
       height="30"
       className="d-inline-block align-top"
      />
      <div href="">
       <Card.Title>{peoples.name}</Card.Title>
       <Card.Text>
        {peoples.Jobs}
       </Card.Text>
      </div>
      <VisibilityIcon style={{ height: '50%', padding: '2px', background: '#c3bfbf', borderRadius: '5px' }}>
      </VisibilityIcon>
     </Card.Body>
    ))}

   </Card>
  </CardGroup >

 )
}
