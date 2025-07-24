import React, { } from "react";
import { UseCardInfo } from "../courseList/CourseList";
import { Table, Card } from "antd";
import { ColumnsType } from 'antd/es/table';
import { setGlobalState, useGlobalState } from "../dashboard";



const MyTable = (props) => {
    const columns = [
        {
            title: 'Item',
            dataIndex: 'name',
        },
        {
            title: 'Price',
            dataIndex: 'age',

        },
        {
            title: 'Image',
            dataIndex: 'address',

        },
        {
            title: 'Remove',
            dataIndex: 'address',

        },
    ];
    const data = [
        {
            key: '1',
            name: 'John Brown',
            age: 32,
            address: 'New York No. 1 Lake Park',
        },
        {
            key: '2',
            name: 'Jim Green',
            age: 42,
            address: 'London No. 1 Lake Park',
        },
        {
            key: '3',
            name: 'Joe Black',
            age: 32,
            address: 'Sydney No. 1 Lake Park',
        },
        {
            key: '4',
            name: 'Jim Red',
            age: 32,
            address: <button onClick={(id) => { console.log(UseCardInfo); }}></button>,

        },
    ];

    const [list] = useGlobalState('list')
    const [t1] = useGlobalState('title')
    const [t2] = useGlobalState('price')
    const [t3] = useGlobalState('image')
    const [t4] = useGlobalState('keyId')
    // const [c4] = useGlobalState('c4')

    console.log(list);
    console.log(list[0].c1);
    console.log(list[0].c2);

    const remKey = (id) => {
        console.log(lastCard);

    }

    list.map(user => console.log(user))


    const { src, price, item, id, title } = props
    return (
        <>
            <table className="thistable">

                <thead>
                    <tr>
                        <td>Item</td>
                        <td>Price</td>
                        <td>image</td>
                        <td>Remove</td>
                        {/* <td><button onClick={remKey}></button></td> */}
                    </tr>
                </thead>
                <tbody>



                {list.map(user =>
            <tr>


                        <td >
                            {user.c1}
                        </td>

                        <td >
                            {user.c2}
                        </td>

                        <td >
                            {user.c3}
                        </td>

                        <td >
                            {user.c4}
                        </td>

            </tr>
                    )}
                </tbody>
            </table>
            {/* <Table
                columns={columns}
                dataSource={data}
                pagination={false}
                filterSearch={false}

            >

            </Table> */}

        </>


    )
}

export default MyTable

