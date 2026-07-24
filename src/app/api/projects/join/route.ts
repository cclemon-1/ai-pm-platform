import { NextRequest, NextResponse } from 'next/server';
// import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { pinCode, userId = 'usr_demo' } = body;

    if (!pinCode || typeof pinCode !== 'string' || pinCode.trim().length !== 7) {
      return NextResponse.json(
        { error: 'Invalid PIN code. PIN must be exactly 7 alphanumeric characters.' },
        { status: 400 }
      );
    }

    const trimmedPin = pinCode.trim();

    // In production with Prisma:
    /*
    const project = await prisma.project.findUnique({
      where: { pinCode: trimmedPin },
      include: { owner: true }
    });

    if (!project) {
      return NextResponse.json(
        { error: 'Project not found with the provided 7-character PIN.' },
        { status: 404 }
      );
    }

    // Check if user is already a member
    const existingMembership = await prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId: project.id,
          userId: userId
        }
      }
    });

    if (existingMembership) {
      return NextResponse.json(
        { error: 'Project is already bound to your workspace.' },
        { status: 409 }
      );
    }

    // Create member binding
    const membership = await prisma.projectMember.create({
      data: {
        projectId: project.id,
        userId: userId,
        role: 'MEMBER',
        approvedStatus: 'APPROVED'
      }
    });
    */

    return NextResponse.json({
      message: 'Project PIN validated and successfully bound to workspace.',
      pinCode: trimmedPin
    });
  } catch (error: any) {
    console.error('Error binding project via PIN:', error);
    return NextResponse.json(
      { error: 'Failed to bind project.', details: error.message },
      { status: 500 }
    );
  }
}
