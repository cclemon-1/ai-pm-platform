import { NextRequest, NextResponse } from 'next/server';
import { CopilotAgentEngine } from '@/lib/copilot-agent';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query } = body;

    if (!query) {
      return NextResponse.json({ error: 'Query is required for web search.' }, { status: 400 });
    }

    const response = await CopilotAgentEngine.executeExternalWebSearch(query);

    return NextResponse.json(response);
  } catch (error: any) {
    return NextResponse.json({ error: 'Web search grounding failed.' }, { status: 500 });
  }
}
