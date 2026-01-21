export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: number;
  jobType: "Full-Time" | "Part-Time" | "Internship";
  description: string;
  responsibilities: string[];
  requirements: string[];
}
