import { Link } from "react-router";
import ScoreCircle from "~/Components/ScoreCircle";
import { useEffect, useState } from "react";

const ResumeCard = ({ resume: { id, companyName, jobTitle, feedback, imagePath } }: { resume: Resume }) => {
    const [resumeUrl, setResumeUrl] = useState("");

    useEffect(() => {
        setResumeUrl(imagePath);
    }, [imagePath]);

    return (
        <Link to={`/resume/${id}`} className="resume-card animate-in fade-in duration-1000">

            {/* HEADER (You removed this earlier!) */}
            <div className="resume-card-header flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    {companyName && <h2 className="!text-black font-bold break-words">{companyName}</h2>}
                    {jobTitle && <h3 className="text-lg break-words text-gray-500">{jobTitle}</h3>}
                    {!companyName && !jobTitle && <h2 className="!text-black font-bold">Resume</h2>}
                </div>

                <div className="flex-shrink-0">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>

            {/* IMAGE */}
            {resumeUrl && (
                <div className="gradient-border mt-4">
                    <img
                        src={resumeUrl}
                        alt="resume"
                        className="w-full h-[350px] object-cover"
                    />
                </div>
            )}
        </Link>
    );
};

export default ResumeCard;
