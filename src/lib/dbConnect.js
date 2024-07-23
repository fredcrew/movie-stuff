const mongoose = require("mongoose");
/*MongoDb Cluster   username = MovieStuff        password = pudfed-jevho4-biHhuh*/

const connectDb = async () => {
  try {
    await mongoose
      .connect(
        "mongodb+srv://MovieStuff:pudfed-jevho4-biHhuh@moviestuffwebsitedataba.u8qjjhk.mongodb.net/"
      )
      .then(console.log("Mongo Db connected"));
  } catch (error) {
    console.log(`Error connecting to databse: ${error.message}`);
  }
};

module.exports = connectDb;
