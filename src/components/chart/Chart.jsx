import React from 'react'
import Card from 'react-bootstrap/Card';

import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';



export default function Chart({ data }) {

 return (
  <Card className='homeCards' style={{ display: 'flex', marginTop: '1%',width:'95%'}}>
   <Card.Title>Month Sale</Card.Title>
   <ResponsiveContainer width={"100%"} aspect={'3'}>
    <LineChart data={data}>
     <Line type="monotone" dataKey="Sales" stroke="#8884d8" />
     <CartesianGrid stroke="#ccc" strokeDasharray="5 2" />
     <XAxis dataKey="name" />
     <Tooltip />
    </LineChart>
   </ResponsiveContainer>
  </Card>
  )
}
