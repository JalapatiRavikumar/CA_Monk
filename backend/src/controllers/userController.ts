import { Request, Response } from 'express';
import User, { IUser } from '../models/User';
import Job from '../models/Job';
import generateToken from '../utils/generateToken';
import mongoose from 'mongoose';

interface AuthRequest extends Request {
    user?: IUser;
}

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
export const authUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id.toString()),
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
export const registerUser = async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400).json({ message: 'User already exists' });
        return;
    }

    const user = await User.create({
        name,
        email,
        password,
        role,
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id.toString()),
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Toggle save job
// @route   POST /api/users/save-job/:jobId
// @access  Private
export const toggleSaveJob = async (req: AuthRequest, res: Response) => {
    try {
        const user = await User.findById(req.user?._id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const jobId = req.params.jobId;
        if (typeof jobId !== 'string') {
            return res.status(400).json({ message: 'Invalid Job ID' });
        }

        const jobObjectId = new mongoose.Types.ObjectId(jobId);

        // Check if job exists
        const job = await Job.findById(jobObjectId);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        const index = user.savedJobs.findIndex(id => id.toString() === jobId);

        if (index === -1) {
            user.savedJobs.push(jobObjectId);
            await user.save();
            res.json({ message: 'Job saved', saved: true });
        } else {
            user.savedJobs.splice(index, 1);
            await user.save();
            res.json({ message: 'Job unsaved', saved: false });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get saved jobs
// @route   GET /api/users/saved-jobs
// @access  Private
export const getSavedJobs = async (req: AuthRequest, res: Response) => {
    try {
        const user = await User.findById(req.user?._id).populate('savedJobs');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user.savedJobs);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = async (req: AuthRequest, res: Response) => {
    const user = await User.findById(req.user?._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};
