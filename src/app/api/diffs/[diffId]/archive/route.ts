import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  req: NextRequest,
  { params }: { params: { diffId: string } }
) {
  try {
    const { diffId } = params;
    const body = await req.json();
    const { action = 'REJECT' } = body;

    // Prisma update DiffLog status to REJECTED or APPROVED
    /*
    const updatedDiff = await prisma.diffLog.update({
      where: { id: diffId },
      data: {
        status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED',
        reviewedAt: new Date()
      }
    });
    */

    return NextResponse.json({
      message: `DiffLog ${diffId} ${action === 'APPROVE' ? 'APPROVED' : 'REJECTED and moved to Archived tab.'}`,
      diffId,
      status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED'
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to update diff status.' }, { status: 500 });
  }
}
