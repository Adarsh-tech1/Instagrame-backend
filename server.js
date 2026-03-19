require("dotenv").config();
const connectDB = require("./src/config/db");
const app = require("./src/app");

connectDB();

let port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
