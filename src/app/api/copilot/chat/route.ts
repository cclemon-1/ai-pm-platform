import { NextRequest, NextResponse } from 'next/server';
import { CopilotAgentEngine, GroundedContextPayload } from '@/lib/copilot-agent';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, contextState } = body;

    if (!query) {
      return NextResponse.json({ error: 'Query parameter is required.' }, { status: 400 });
    }

    const payload: GroundedContextPayload = contextState || {
      projectTitle: 'Autonomous AI Code Reviewer',
      pinCode: 'k8T2x9P',
      ownerName: 'Alex Rivera',
      rawKnowledgeDocs: [
        { section: 'Architecture Specification', content: 'System utilizes Next.js App Router, Tailwind CSS, PostgreSQL pgvector embeddings, and microservices.' }
      ],
      tasks: [],
      meetings: [],
      diffLogs: []
    };

    const response = await CopilotAgentEngine.processUserQuery(query, payload);

    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json({ error: 'Copilot query failed.', details: error.message }, { status: 500 });
  }
}
