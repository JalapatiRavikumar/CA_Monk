import mongoose, { Document, Schema } from 'mongoose';

export interface IJob extends Document {
    title: string;
    company: string;
    location: string;
    type: string;
    description: string;
    requirements: string[];
    postedBy: mongoose.Types.ObjectId;
}

const JobSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        company: { type: String, required: true },
        location: { type: String, required: true },
        type: { type: String, required: true },
        description: { type: String, required: true },
        requirements: [{ type: String }],
        postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true }
);

export default mongoose.model<IJob>('Job', JobSchema);
