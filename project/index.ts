import { Sequelize } from 'sequelize';
import User from "./models/User"
//const {Sequelize} = require('sequelize');

const dbURL = "postgres://postgres:_________@localhost:5432/shop";
const sequelize = new Sequelize(dbURL, {logging: false});

async function testConnection(){
    try {
        await sequelize.authenticate();
        console.log('DB Connection Established')
    
    } catch (error) {
        console.log('DB Connection Error', error);
    }

}

testConnection();


export default sequelize;