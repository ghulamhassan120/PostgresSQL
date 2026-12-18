import {Sequelize,DataTypes}from "sequelize"
import { sequelize } from "../config/db.js"

export const User=sequelize.define(
    'User',
    {
        firstName:{
            type:DataTypes.STRING,
            allowNull:false
        },
        lastName:{
            type:DataTypes.STRING,
        },
    }
)