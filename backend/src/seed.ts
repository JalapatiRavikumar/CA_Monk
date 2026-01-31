import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Job from './models/Job';
import User from './models/User';

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI as string);
        console.log('Connected to MongoDB');

        // Create a dummy recruiter if none exists
        let recruiter = await User.findOne({ role: 'recruiter' });
        if (!recruiter) {
            recruiter = await User.create({
                name: 'Demo Company',
                email: 'recruiter@demo.com',
                password: 'password123',
                role: 'recruiter'
            });
            console.log('Created demo recruiter');
        }

        const jobs = [
            {
                title: 'Backend Developer Intern',
                company: 'TechStart Inc.',
                location: 'Remote',
                type: 'Internship',
                description: 'Exciting opportunity for a backend developer intern to work with Express and TypeScript.',
                requirements: ['Node.js', 'Express', 'TypeScript', 'MongoDB'],
                postedBy: recruiter._id
            },
            {
                title: 'Full Stack Engineer',
                company: 'CloudScale',
                location: 'New York, NY',
                type: 'Full-time',
                description: 'Join our core engineering team to build scalable cloud solutions.',
                requirements: ['React', 'Node.js', 'AWS', 'Docker'],
                postedBy: recruiter._id
            },
            {
                title: 'Frontend Developer',
                company: 'DesignFirst',
                location: 'Remote',
                type: 'Contract',
                description: 'Help us create beautiful user interfaces for our global clients.',
                requirements: ['React', 'CSS3', 'Framer Motion', 'TypeScript'],
                postedBy: recruiter._id
            }
        ];

        await Job.deleteMany({}); // Optional: Clear existing jobs
        await Job.insertMany(jobs);
        console.log('Successfully seeded 3 jobs!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
