import mongoose from "mongoose";

const Connectdb = async () => {
  await mongoose.connection.on("connected", () => {
    console.log("Connected");
  });

  await mongoose
    .connect(process.env.CONNECT_DB)
    .then(() => {
      console.log("Mongodb is connected");
    })
    .catch((err) => {
      console.log(err);
    });
};

export default Connectdb;
