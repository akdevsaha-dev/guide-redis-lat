import { Worker } from "bullmq";

const worker = new Worker(
  "emails",
  async (job) => {
    //for multiple jobs inside a queue use job.name
    console.log("processing email job...", job.id, job.name, job.data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Email job comeplete", job.id, job.name, job.data);
  },
  {
    connection,
  },
);
