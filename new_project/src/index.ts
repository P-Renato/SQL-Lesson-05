import { Sequelize } from 'sequelize';
//const {Sequelize} = require('sequelize');

const dbURL = "postgres://postgres:@localhost:5432/shop";
const sequelize = new Sequelize(dbURL);

async function testConnection(){
    try {
        await sequelize.authenticate();
        console.log('DB Connection Established')
    
    } catch (error) {
        console.log('DB Connection Error');
    }

}

testConnection();

export default sequelize;