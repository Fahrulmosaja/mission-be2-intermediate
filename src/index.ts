import cors from "cors";
import { PORT } from "./utils/env";
import app from "./app";

app.use(cors());

app.listen(PORT, () => {
  console.log(`server is running on PORT: ${PORT}`);
});
