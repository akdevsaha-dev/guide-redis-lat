import express from "express";
import { emailQueue } from "../queue";

const app = express();

app.use(express.json());

app.post("/signup", async (req, res) => {
  const { email, description } = req.body;
  emailQueue.add(
    "send-welcome-email",
    {
      to: email,
      body: description,
    },
    {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000,
      },
    },
  );
});
