import { Model, DataTypes } from "sequelize";
import sequelize from "../index";

class User extends Model {
    declare id: number;
    declare name: string;
    declare email: string | null;
}

User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        unique: true,
        primaryKey: true
    },

    name: {
        type: DataTypes.INTEGER,
        allowNull: false
    },

    email: {
        type: DataTypes.INTEGER,
        allowNull: false
    }


},
{ sequelize: sequelize, tableName: "users"}
);

await sequelize.sync({force: true})

const newUser1 = await User.create({name: "someone", email: "someone@gmail.com"});
console.log(newUser1)
const newUser2 = await User.create({name: "someone_else", email: "someone_else@gmail.com"});
console.log(newUser2)




const users = await User.findAll({raw:true});
console.log("List of users", users);

export default User;