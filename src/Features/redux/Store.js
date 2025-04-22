import { configureStore } from '@reduxjs/toolkit'
import { Register } from '../User/Register'
import Login from '../User/Login'
const Store = configureStore({
    reducer:{
    userrregister:Register,
    userlogin:Login
    }
})
export default Store