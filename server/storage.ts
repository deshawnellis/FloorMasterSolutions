import type { User, InsertUser, Project, Room } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Project storage
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: Omit<Project, "id" | "createdAt" | "updatedAt">): Promise<Project>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  // Room storage
  addRoom(projectId: string, room: Omit<Room, "id" | "createdAt">): Promise<Room | undefined>;
  updateRoom(projectId: string, roomId: string, updates: Partial<Room>): Promise<Room | undefined>;
  deleteRoom(projectId: string, roomId: string): Promise<boolean>;
  
  // Image storage
  storeImage(imageData: string): Promise<string>;
  getImage(id: string): Promise<string | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private images: Map<string, string>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.images = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(project: Omit<Project, "id" | "createdAt" | "updatedAt">): Promise<Project> {
    const id = randomUUID();
    const now = new Date();
    const newProject: Project = {
      ...project,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.projects.set(id, newProject);
    return newProject;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updatedProject = {
      ...project,
      ...updates,
      updatedAt: new Date(),
    };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  async addRoom(projectId: string, room: Omit<Room, "id" | "createdAt">): Promise<Room | undefined> {
    const project = this.projects.get(projectId);
    if (!project) return undefined;
    
    const newRoom: Room = {
      ...room,
      id: randomUUID(),
      createdAt: new Date(),
    };
    
    project.rooms.push(newRoom);
    project.updatedAt = new Date();
    this.projects.set(projectId, project);
    
    return newRoom;
  }

  async updateRoom(projectId: string, roomId: string, updates: Partial<Room>): Promise<Room | undefined> {
    const project = this.projects.get(projectId);
    if (!project) return undefined;
    
    const roomIndex = project.rooms.findIndex(r => r.id === roomId);
    if (roomIndex === -1) return undefined;
    
    project.rooms[roomIndex] = { ...project.rooms[roomIndex], ...updates };
    project.updatedAt = new Date();
    this.projects.set(projectId, project);
    
    return project.rooms[roomIndex];
  }

  async deleteRoom(projectId: string, roomId: string): Promise<boolean> {
    const project = this.projects.get(projectId);
    if (!project) return false;
    
    const roomIndex = project.rooms.findIndex(r => r.id === roomId);
    if (roomIndex === -1) return false;
    
    project.rooms.splice(roomIndex, 1);
    project.updatedAt = new Date();
    this.projects.set(projectId, project);
    
    return true;
  }

  async storeImage(imageData: string): Promise<string> {
    const id = randomUUID();
    this.images.set(id, imageData);
    return id;
  }

  async getImage(id: string): Promise<string | undefined> {
    return this.images.get(id);
  }
}

export const storage = new MemStorage();
