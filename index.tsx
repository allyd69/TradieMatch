import { useEffect, useState } from "react";

interface Job {
  _id: string;
  title: string;
  address: string;
}

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    fetch("/api/jobs/list")
      .then(res => res.json())
      .then((data) => {
        const jobsWithId = data.map((job: any) => ({
          _id: job._id.toString(),
          title: job.title || "No title",
          address: job.address || "No address",
        }));
        setJobs(jobsWithId);
      })
      .catch((err) => console.error("Failed to fetch jobs:", err));
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-blue-800">TradieMatch</h1>
      <a
        href="/jobs/create"
        className="bg-orange-600 text-white px-4 py-2 rounded mb-4 inline-block"
      >
        Post a Job
      </a>

      <h2 className="text-xl font-semibold mb-2 mt-4">Recent Jobs</h2>
      <ul>
        {jobs.map((job) => (
          <li key={job._id} className="border p-2 rounded mb-2">
            <a
              href={`/jobs/${job._id}`}
              className="text-blue-600 font-medium"
            >
              {job.title}
            </a>{" "}
            – {job.address}
          </li>
        ))}
      </ul>

      <a
        href="/tradies/create"
        className="mt-6 inline-block text-blue-600"
      >
        Are you a tradie? Create Profile
      </a>
    </div>
  );
}
