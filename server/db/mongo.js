import mongoose from 'mongoose';
import { env } from '../config/env.js';
import { initialProfile, initialProjects, initialSkills } from './seedData.js';

const profileSchema = new mongoose.Schema(
  {
    singletonKey: { type: String, unique: true, default: 'main' },
    data: { type: mongoose.Schema.Types.Mixed, required: true }
  },
  { timestamps: true }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    tagline: { type: String, default: '' },
    description: { type: String, default: '' },
    category: { type: String, default: 'Full-Stack' },
    techStack: { type: [String], default: [] },
    liveUrl: { type: String, default: '' },
    repoUrl: { type: String, default: '' },
    accentColor: { type: String, default: '#00f5d4' },
    artVariant: { type: String, default: 'orbital' },
    metrics: { type: String, default: '' },
    highlights: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    year: { type: String, default: '2026' },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, default: 'Frontend' },
    level: { type: Number, default: 80, min: 10, max: 100 },
    color: { type: String, default: '#00f5d4' },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    subject: { type: String, default: 'Portfolio Inquiry' },
    message: { type: String, required: true },
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

const Profile = mongoose.models.Profile || mongoose.model('Profile', profileSchema);
const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
const Skill = mongoose.models.Skill || mongoose.model('Skill', skillSchema);
const Message = mongoose.models.Message || mongoose.model('Message', messageSchema);

const serialize = (doc) => {
  if (!doc) return null;
  const obj = typeof doc.toObject === 'function' ? doc.toObject() : doc;
  const { _id, __v, ...rest } = obj;
  return { id: String(_id), ...rest };
};

let connected = false;

async function ensureSeeded() {
  const existingProfile = await Profile.findOne({ singletonKey: 'main' });
  if (!existingProfile) {
    await Profile.create({ singletonKey: 'main', data: initialProfile });
  }
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(initialProjects);
  }
  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany(initialSkills);
  }
}

export const mongoRepo = {
  driver: 'MongoDB (Mongoose)',
  async connect() {
    if (connected && mongoose.connection.readyState === 1) return true;
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 5000 });
    connected = true;
    await ensureSeeded();
    return true;
  },
  async getStats() {
    const [projects, skills, messages, unreadMessages] = await Promise.all([
      Project.countDocuments(),
      Skill.countDocuments(),
      Message.countDocuments(),
      Message.countDocuments({ read: false })
    ]);
    return { projects, skills, messages, unreadMessages };
  },
  async getProfile() {
    const doc = await Profile.findOne({ singletonKey: 'main' }).lean();
    return doc ? doc.data : initialProfile;
  },
  async updateProfile(patch) {
    const current = await this.getProfile();
    const updated = { ...current, ...patch };
    await Profile.findOneAndUpdate(
      { singletonKey: 'main' },
      { $set: { data: updated } },
      { upsert: true, new: true }
    );
    return updated;
  },
  async listProjects() {
    const docs = await Project.find().sort({ sortOrder: 1, createdAt: -1 }).lean();
    return docs.map(serialize);
  },
  async createProject(data) {
    const doc = await Project.create(data);
    return serialize(doc);
  },
  async updateProject(id, data) {
    if (!mongoose.isValidObjectId(id)) return null;
    const doc = await Project.findByIdAndUpdate(id, { $set: data }, { new: true }).lean();
    return serialize(doc);
  },
  async deleteProject(id) {
    if (!mongoose.isValidObjectId(id)) return false;
    const res = await Project.findByIdAndDelete(id);
    return Boolean(res);
  },
  async listSkills() {
    const docs = await Skill.find().sort({ sortOrder: 1, level: -1 }).lean();
    return docs.map(serialize);
  },
  async createSkill(data) {
    const doc = await Skill.create(data);
    return serialize(doc);
  },
  async updateSkill(id, data) {
    if (!mongoose.isValidObjectId(id)) return null;
    const doc = await Skill.findByIdAndUpdate(id, { $set: data }, { new: true }).lean();
    return serialize(doc);
  },
  async deleteSkill(id) {
    if (!mongoose.isValidObjectId(id)) return false;
    const res = await Skill.findByIdAndDelete(id);
    return Boolean(res);
  },
  async listMessages() {
    const docs = await Message.find().sort({ createdAt: -1 }).lean();
    return docs.map(serialize);
  },
  async createMessage(data) {
    const doc = await Message.create(data);
    return serialize(doc);
  },
  async markMessageRead(id, read = true) {
    if (!mongoose.isValidObjectId(id)) return null;
    const doc = await Message.findByIdAndUpdate(id, { $set: { read: Boolean(read) } }, { new: true }).lean();
    return serialize(doc);
  },
  async deleteMessage(id) {
    if (!mongoose.isValidObjectId(id)) return false;
    const res = await Message.findByIdAndDelete(id);
    return Boolean(res);
  },
  async resetSeed() {
    await Promise.all([Profile.deleteMany({}), Project.deleteMany({}), Skill.deleteMany({})]);
    await ensureSeeded();
  }
};
