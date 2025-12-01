import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/api/flintstones", (req, res) => {
  res.json([
    {
      name: "Betty",
      age: 43,
      friends_with: ["Wilma", "Lola"],
    },
    {
      name: "Barney",
      age: 45,
      friends_with: ["Fred", "Charlie", "Joe"],
    },
  ]);
});

app.listen(3000, () => {
  console.log("Mock API running at http://localhost:3000/api/flintstones");
});
