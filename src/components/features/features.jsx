import React from 'react'

import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';

import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

export default function Features() {
 return (
  <>
   <CardGroup className='card3'>
    <Card className='homeCards' >
     <Card.Body>
      <Card.Title>Revenue</Card.Title>
      <Card.Title> $2.415</Card.Title>
      <Card.Text>
       -11.2 <ArrowDownwardIcon style={{ color: 'red' }}></ArrowDownwardIcon>
      </Card.Text>
      <Card.Text>
       Compared to last month
      </Card.Text>
     </Card.Body>
    </Card>
    <Card className='homeCards' style={{ flexGrow: '1' }}>
     <Card.Body>
      <Card.Title>Sales</Card.Title>
      <Card.Title> $2.415</Card.Title>
      <Card.Text>
       -11.2 <ArrowDownwardIcon style={{ color: 'red' }}></ArrowDownwardIcon>
      </Card.Text>
      <Card.Text>
       Compared to last month
      </Card.Text>
     </Card.Body>
    </Card>
    <Card className='homeCards' style={{ flexGrow: '1' }}>
     <Card.Body>
      <Card.Title>Revenue</Card.Title>
      <Card.Title> $2.415</Card.Title>
      <Card.Text>
       -11.2 <ArrowUpwardIcon style={{ color: 'green' }}></ArrowUpwardIcon>
      </Card.Text>
      <Card.Text>
       Compared to last month
      </Card.Text>
     </Card.Body>
    </Card>
   </CardGroup>

  </>
 )
}
