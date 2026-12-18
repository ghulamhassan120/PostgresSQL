 import { Sequelize } from "sequelize";
const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false, // Supabase ke SSL ke liye
    },
  },
});
const connectDb = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
   
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export{connectDb,sequelize}