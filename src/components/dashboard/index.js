import Dashboard from "./Dashboard";
import { createGlobalState } from 'react-hooks-global-state';

const {setGlobalState, useGlobalState } = createGlobalState({

    title: [],
    price: [],
    image: [],
    keyId: [],
    list: [{
        card1:'free',
        card2:'tree',
        card3:'gree',
        card4:'bree',
    }
    ],


})

export { useGlobalState, setGlobalState };
export default Dashboard;