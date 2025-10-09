export const resumes: Resume[] = [
  {
    id: "1",
    companyName: "Google",
    jobTitle: "Frontend Developer",
    imagePath: "/images/resume-1.png",
    resumePath: "/resumes/resume-1.pdf",
    feedback: {
      overallScore: 85,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
  {
    id: "2",
    companyName: "Microsoft",
    jobTitle: "Cloud Engineer",
    imagePath: "/images/resume-2.png",
    resumePath: "/resumes/resume-2.pdf",
    feedback: {
      overallScore: 55,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
  {
    id: "3",
    companyName: "Apple",
    jobTitle: "iOS Developer",
    imagePath: "/images/resume-3.png",
    resumePath: "/resumes/resume-3.pdf",
    feedback: {
      overallScore: 75,
      ATS: {
        score: 90,
        tips: [],
      },
      toneAndStyle: {
        score: 90,
        tips: [],
      },
      content: {
        score: 90,
        tips: [],
      },
      structure: {
        score: 90,
        tips: [],
      },
      skills: {
        score: 90,
        tips: [],
      },
    },
  },
];

// export const AIResponseFormat = `
//       interface Feedback {
//       overallScore: number; //max 100
//       ATS: {
//         score: number; //rate based on ATS suitability
//         tips: {
//           type: "good" | "improve";
//           tip: string; //give 3-4 tips
//         }[];
//       };
//       toneAndStyle: {
//         score: number; //max 100
//         tips: {
//           type: "good" | "improve";
//           tip: string; //make it a short "title" for the actual explanation
//           explanation: string; //explain in detail here
//         }[]; //give 3-4 tips
//       };
//       content: {
//         score: number; //max 100
//         tips: {
//           type: "good" | "improve";
//           tip: string; //make it a short "title" for the actual explanation
//           explanation: string; //explain in detail here
//         }[]; //give 3-4 tips
//       };
//       structure: {
//         score: number; //max 100
//         tips: {
//           type: "good" | "improve";
//           tip: string; //make it a short "title" for the actual explanation
//           explanation: string; //explain in detail here
//         }[]; //give 3-4 tips
//       };
//       skills: {
//         score: number; //max 100
//         tips: {
//           type: "good" | "improve";
//           tip: string; //make it a short "title" for the actual explanation
//           explanation: string; //explain in detail here
//         }[]; //give 3-4 tips
//       };
//     }`;

// export const prepareInstructions = ({
//   jobTitle,
//   jobDescription,
//   AIResponseFormat,
// }: {
//   jobTitle: string;
//   jobDescription: string;
//   AIResponseFormat: string;
// }) =>
//   `You are an expert in ATS (Applicant Tracking System) and resume analysis.
//   Please analyze and rate this resume and suggest how to improve it.
//   The rating can be low if the resume is bad.
//   Be thorough and detailed. Don't be afraid to point out any mistakes or areas for improvement.
//   If there is a lot to improve, don't hesitate to give low scores. This is to help the user to improve their resume.
//   If available, use the job description for the job user is applying to to give more detailed feedback.
//   If provided, take the job description into consideration.
//   The job title is: ${jobTitle}
//   The job description is: ${jobDescription}
//   Provide the feedback using the following format: ${AIResponseFormat}
//   Return the analysis as a JSON object, without any other text and without the backticks.
//   Do not include any other text or comments.`;

export const AIResponseFormat = `
{
  "overallScore": number,               // 0-100
  "ATS": {
    "score": number,                    // 0-100
    "tips": [{ "type": "good" | "improve", "tip": "string" }]
  },
  "toneAndStyle": {
    "score": number,
    "tips": [{ "type": "good" | "improve", "tip": "string", "explanation": "string" }]
  },
  "content": {
    "score": number,
    "tips": [{ "type": "good" | "improve", "tip": "string", "explanation": "string" }]
  },
  "structure": {
    "score": number,
    "tips": [{ "type": "good" | "improve", "tip": "string", "explanation": "string" }]
  },
  "skills": {
    "score": number,
    "tips": [{ "type": "good" | "improve", "tip": "string", "explanation": "string" }]
  }
}
`.trim();

/**
 * prepareInstructions
 * - jobTitle, jobDescription required
 * - AIResponseFormat optional (defaults to the exported constant above)
 */
export const prepareInstructions = ({
  jobTitle,
  jobDescription,
  AIResponseFormat: responseFormat = AIResponseFormat,
}: {
  jobTitle: string;
  jobDescription: string;
  AIResponseFormat?: string;
}) => `
You are an expert resume analysis assistant. Analyze the uploaded resume in the context of the job below.

Job Title: ${jobTitle}
Job Description: ${jobDescription}

IMPORTANT: Return your answer STRICTLY as a single VALID JSON object that exactly follows this schema (no explanation, no markdown, no extra text, only JSON):

${responseFormat}

Rules:
1. All score fields must be numbers 0-100. If unsure, use 0.
2. "tips" arrays may be empty, but must be present.
3. Do not return any text outside the JSON object.
4. If you cannot extract structured values, still return a JSON object using sensible defaults (scores 0 and empty arrays).

Return only the JSON object.
`.trim();
