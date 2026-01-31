import mongoose, { Document, Schema } from 'mongoose';

export interface IApplication extends Document {
    job: mongoose.Types.ObjectId;
    applicant: mongoose.Types.ObjectId;
    status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
    resumeLink?: string;
}

const ApplicationSchema: Schema = new Schema(
    {
        job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
        applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        status: {
            type: String,
            enum: ['pending', 'reviewed', 'accepted', 'rejected'],
            default: 'pending',
        },
        resumeLink: { type: String },
    },
    { timestamps: true }
);

export default mongoose.model<IApplication>('Application', ApplicationSchema);
