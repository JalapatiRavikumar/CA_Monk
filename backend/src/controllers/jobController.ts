import { Request, Response } from 'express';
import Job from '../models/Job';
import { IUser } from '../models/User';

interface AuthRequest extends Request {
    user?: IUser;
}

// @desc    Fetch all jobs with filters
// @route   GET /api/jobs
// @access  Public
export const getJobs = async (req: Request, res: Response) => {
    const { keyword, location, type } = req.query;

    let query: any = {};

    if (keyword) {
        query.$or = [
            { title: { $regex: keyword, $options: 'i' } },
            { company: { $regex: keyword, $options: 'i' } },
        ];
    }

    if (location && location !== 'All') {
        query.location = { $regex: location, $options: 'i' };
    }

    if (type && type !== 'All') {
        query.type = type;
    }

    const jobs = await Job.find(query).populate('postedBy', 'name email').sort({ createdAt: -1 });
    res.json(jobs);
};

// @desc    Fetch single job
// @route   GET /api/jobs/:id
// @access  Public
export const getJobById = async (req: Request, res: Response) => {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name email');

    if (job) {
        res.json(job);
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
};

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private/Recruiter
export const createJob = async (req: AuthRequest, res: Response) => {
    const { title, company, location, type, description, requirements } = req.body;

    const job = new Job({
        title,
        company,
        location,
        type,
        description,
        requirements,
        postedBy: req.user?._id,
    });

    const createdJob = await job.save();
    res.status(201).json(createdJob);
};
