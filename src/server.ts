import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";

const port = env.PORT;

app.listen(port, async () => {
  await connectDB();
  console.log(`App is running on port ${port}`);
});