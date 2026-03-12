import { FaAmazon, FaGoogle, FaDribbble, FaAirbnb, FaApple, FaRegBookmark, FaBookmark } from "react-icons/fa";
import { SiMeta } from "react-icons/si";

const jobs = [
  {
    company: "Amazon",
    icon: <FaAmazon />,
    title: "Senior UI/UX Designer",
    salary: "$120/hr",
    location: "San Francisco, CA",
    tags: ["Part-time", "Senior level"],
    posted: "5 days ago",
    saved: false
  },
  {
    company: "Google",
    icon: <FaGoogle />,
    title: "Graphic Designer",
    salary: "$150 - 220k",
    location: "Mountain View, CA",
    tags: ["Full-time", "Flexible schedule"],
    posted: "30 days ago",
    saved: true
  },
  {
    company: "Dribbble",
    icon: <FaDribbble className="text-pink-500" />,
    title: "Senior Motion Designer",
    salary: "$85/hr",
    location: "San Francisco, CA",
    tags: ["Contract", "Remote"],
    posted: "18 days ago",
    saved: false
  },
  {
    company: "Meta",
    icon: <SiMeta className="text-blue-600" />,
    title: "UX Designer",
    salary: "$200 - 250k",
    location: "New York, NY",
    tags: ["Full-time", "In office"],
    posted: "3 months ago",
    saved: true
  },
  {
    company: "Airbnb",
    icon: <FaAirbnb className="text-red-500" />,
    title: "Junior UX/UI Designer",
    salary: "$100/hr",
    location: "San Francisco, CA",
    tags: ["Contract", "Remote"],
    posted: "1 day ago",
    saved: false
  },
  {
    company: "Apple",
    icon: <FaApple />,
    title: "Graphic Designer",
    salary: "$85 - 120k",
    location: "Cupertino, CA",
    tags: ["Full-time", "Flexible schedule"],
    posted: "4 days ago",
    saved: true
  },
];

export default function Sixcard() {
  return (
    // Background ko exact match karne ke liye gradient aur color update kiya hai
    <div className="min-h-screen bg-[#e5d1c0] bg-radial-gradient flex items-center justify-center p-10 font-sans" 
         style={{ 
           background: "radial-gradient(circle at center, #f2e1d1 0%, #e5d1c0 100%)" 
         }}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {jobs.map((job, index) => (
          <div
            key={index}
            // Cards ke radius ko 'rounded-[2rem]' kiya hai screenshot jaisa dikhne ke liye
            className="bg-white p-8 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.04)] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between"
          >
            {/* Header: Icon and Save Button */}
            <div className="flex justify-between items-start mb-6">
              <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                <span className="text-2xl">{job.icon}</span>
              </div>
              <button className="flex items-center gap-1.5 text-[11px] font-bold border border-gray-100 px-3 py-1.5 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
                {job.saved ? (
                  <span className="flex items-center gap-1 text-black font-extrabold">Saved <FaBookmark className="text-[10px]" /></span>
                ) : (
                  <span className="flex items-center gap-1">Save <FaRegBookmark className="text-[10px]" /></span>
                )}
              </button>
            </div>

            {/* Company and Posted Date */}
            <div className="mb-2">
              <span className="text-sm font-bold text-gray-900">{job.company}</span>
              <span className="text-[11px] text-gray-400 ml-2 font-medium">{job.posted}</span>
            </div>

            {/* Job Title */}
            <h2 className="text-[22px] font-extrabold text-gray-900 mb-4 leading-[1.2]">
              {job.title}
            </h2>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-10">
              {job.tags.map((tag, i) => (
                <span key={i} className="bg-[#f7f8f9] text-[#5e6368] text-[10px] font-bold px-3 py-1.5 rounded-lg border border-gray-100">
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer: Salary and Apply Button */}
            <div className="flex justify-between items-end mt-auto">
              <div className="mb-1">
                <p className="text-xl font-black text-gray-900 tracking-tight">{job.salary}</p>
                <p className="text-gray-400 text-[11px] mt-1 font-semibold">{job.location}</p>
              </div>
              <button className="bg-black text-white px-7 py-3 rounded-2xl text-[13px] font-black hover:scale-105 transition-all shadow-[0_10px_20px_rgba(0,0,0,0.15)] active:scale-95">
                Apply now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}