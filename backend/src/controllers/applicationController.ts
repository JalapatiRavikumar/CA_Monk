import { Request, Response } from 'express';
import Application from '../models/Application';
import { IUser } from '../models/User';

interface AuthRequest extends Request {
    user?: IUser;
}

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private/Candidate
export const applyForJob = async (req: AuthRequest, res: Response) => {
    const { jobId, resumeLink } = req.body;

    const application = new Application({
        job: jobId,
        applicant: req.user?._id,
        resumeLink,
    });

    const createdApplication = await application.save();
    res.status(201).json(createdApplication);
};

// @desc    Get applications for a job (Recruiter)
// @route   GET /api/applications/job/:jobId
// @access  Private/Recruiter
export const getJobApplications = async (req: AuthRequest, res: Response) => {
    const applications = await Application.find({ job: req.params.jobId }).populate('applicant', 'name email');
    res.json(applications);
};

// @desc    Get my applications (Candidate)
// @route   GET /api/applications/my
// @access  Private/Candidate
export const getMyApplications = async (req: AuthRequest, res: Response) => {
    const applications = await Application.find({ applicant: req.user?._id }).populate('job');
    res.json(applications);
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private/Recruiter
export const updateApplicationStatus = async (req: AuthRequest, res: Response) => {
    const { status } = req.body;

    const application = await Application.findById(req.params.id);

    if (application) {
        application.status = status;
        const updatedApplication = await application.save();
        res.json(updatedApplication);
    } else {
        res.status(404).json({ message: 'Application not found' });
    }
};
