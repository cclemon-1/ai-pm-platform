import { NextRequest, NextResponse } from 'next/server';
import { TaskAutomationEngine } from '@/services/task-automation';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const timezone = searchParams.get('timezone') || 'Asia/Singapore';

    // Mock response or Prisma query
    const tasks = [
      {
        id: 'task_1',
        projectId: 'proj_01',
        memberId: 'm1',
        memberName: 'Alex Rivera (Lead Architect)',
        taskName: 'Implement pgvector RAG Schema Ingestion',
        deadline: '2026-07-26',
        status: 'IN_PROGRESS' as const
      },
      {
        id: 'task_2',
        projectId: 'proj_01',
        memberId: 'm1',
        memberName: 'Alex Rivera (Lead Architect)',
        taskName: 'Draft Security & JWT Auth Spec',
        deadline: '2026-07-22',
        status: 'TODO' as const
      }
    ];

    const sortedTasks = TaskAutomationEngine.sortTasksByUrgency(tasks, timezone);
    const alerts = TaskAutomationEngine.evaluateAutomationTriggers(tasks, timezone);

    return NextResponse.json({
      tasks: sortedTasks,
      automationAlerts: alerts
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to fetch tasks.' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { taskId, taskName, status } = body;

    // Prisma update for inline title edit or status toggle
    return NextResponse.json({
      success: true,
      updatedTask: { taskId, taskName, status }
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to update task.' }, { status: 500 });
  }
}
