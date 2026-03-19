import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth';
import { prisma } from '../index';

export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, status } = req.body;
    const userId = req.userId;

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const task = await prisma.task.create({
      data: {
        title,
        description,
        status: status || 'pending',
        userId
      }
    });
    
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create task' });
  }
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const { status, title } = req.query;

    const whereClause: any = { userId };
    
    if (status) {
      whereClause.status = status as string;
    }
    
    if (title) {
      whereClause.title = {
        contains: title as string
      };
    }

    const tasks = await prisma.task.findMany({
      where: whereClause,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' }
    });

    const total = await prisma.task.count({ where: whereClause });

    res.json({
      data: tasks,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    const taskId = parseInt(req.params.id);
    const { title, description, status } = req.body;

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { title, description, status }
    });

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update task' });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    const taskId = parseInt(req.params.id);

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    await prisma.task.delete({ where: { id: taskId } });

    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
};

export const toggleTaskStatus = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;
    const taskId = parseInt(req.params.id);

    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const task = await prisma.task.findFirst({ where: { id: taskId, userId } });
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const updatedStatus = task.status === 'completed' ? 'pending' : 'completed';

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: { status: updatedStatus }
    });

    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle task status' });
  }
};
