import { useState } from "react";
import { usePuterStore } from "~/lib/puter";
import Navbar from "~/Components/Navbar";
import { jsPDF } from "jspdf";
import { marked } from "marked";
import {useNavigate} from "react-router";

const MakeResume = () => {
    const navigate = useNavigate();

  const { ai } = usePuterStore();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    qualification: "",
    experience: "",
    skills: "",
    objective: "",
  });
  const [template, setTemplate] = useState("modern");
  const [generatedResume, setGeneratedResume] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleGenerate = async () => {
    setLoading(true);

    const prompt = `
    You are a professional resume writer. Create a polished, ATS-friendly resume in Markdown format.
    The resume should include: Name, Contact Info, Professional Summary, Education, Experience, Skills, and Career Objective.
    Use consistent section titles and proper formatting.
    Make it concise, formal, and job-ready.

    Name: ${form.name}
    Email: ${form.email}
    Phone: ${form.phone}
    Qualification: ${form.qualification}
    Experience: ${form.experience}
    Skills: ${form.skills}
    Career Objective: ${form.objective}
    `;

    const response = await ai.chat(prompt);

    let content = "Error generating resume.";

    if (typeof response?.message?.content === "string") {
      content = response.message.content;
    } else if (Array.isArray(response?.message?.content)) {
      content = response.message.content.map((part: any) => part.text || "").join("\n");
    }

    // Convert Markdown → HTML
    // const formattedHTML = marked.parse(content);
    const formattedHTML = await marked.parse(content);


    setGeneratedResume(formattedHTML);
    setLoading(false);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    doc.html(document.getElementById("resume-content") as HTMLElement, {
      callback: (pdf) => pdf.save(`${form.name || "Resume"}.pdf`),
      margin: [30, 30, 30, 30],
      html2canvas: { scale: 0.6 },
    });
  };

  return (
    <main className="p-10 bg-[url('/images/bg-main.svg')] bg-cover min-h-screen text-gray-900">
      
   <button
      onClick={() => navigate("/")}
      className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-5 py-2 rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-300"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 19l-7-7 7-7"
        />
      </svg>
      <span>Back to Home</span>
    </button>



      <h1 className="text-3xl font-bold mb-6">AI Resume Builder</h1>

      <div className="flex flex-col gap-4 w-full max-w-2xl">
        <select
          className="border border-gray-300 rounded-lg p-3 text-gray-700 font-medium"
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
        >
          <option value="modern">Modern Template</option>
          <option value="classic">Classic Template</option>
          <option value="minimalist">Minimalist Template</option>
        </select>

        <input name="name" placeholder="Full Name" onChange={handleChange} className="input" />
        <input name="email" placeholder="Email" onChange={handleChange} className="input" />
        <input name="phone" placeholder="Phone Number" onChange={handleChange} className="input" />
        <textarea name="qualification" placeholder="Education / Qualification" onChange={handleChange} rows={2} className="textarea" />
        <textarea name="experience" placeholder="Experience" onChange={handleChange} rows={2} className="textarea" />
        <textarea name="skills" placeholder="Skills (comma separated)" onChange={handleChange} rows={2} className="textarea" />
        <textarea name="objective" placeholder="Career Objective" onChange={handleChange} rows={3} className="textarea" />

        <button onClick={handleGenerate} disabled={loading} className="primary-button">
          {loading ? "Generating Resume..." : "Generate Resume"}
        </button>
      </div>

      {generatedResume && (
        <section className={`mt-10 bg-white p-8 rounded-2xl shadow-md border border-gray-200 ${template}-resume`}>
          <h2 className="text-2xl font-semibold mb-4">Generated Resume</h2>
          <div
            id="resume-content"
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: generatedResume }}
          />
          <button
            onClick={handleDownloadPDF}
            className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition-all"
          >
            📄 Download as PDF
          </button>
        </section>
      )}
    </main>
  );
};

export default MakeResume;
