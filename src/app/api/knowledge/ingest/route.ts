import { NextRequest, NextResponse } from 'next/server';
import { DiffRouterEngine, IngestionMethod } from '@/services/diff-router';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      projectId = 'proj_01',
      targetSection,
      extractedText,
      sourceType = 'TXT',
      ingestionMethod = 'DIRECT_TEXT',
      proposerId = 'usr_8921'
    } = body;

    if (!targetSection || !extractedText) {
      return NextResponse.json(
        { error: 'targetSection and extractedText are required.' },
        { status: 400 }
      );
    }

    const result = await DiffRouterEngine.routeIngestionPayload({
      projectId,
      targetSection,
      extractedText,
      sourceType,
      ingestionMethod: ingestionMethod as IngestionMethod,
      proposerId
    });

    return NextResponse.json({
      success: true,
      decision: result
    });
  } catch (error: any) {
    console.error('Ingest route error:', error);
    return NextResponse.json(
      { error: 'Failed to process knowledge ingestion.', details: error.message },
      { status: 500 }
    );
  }
}
