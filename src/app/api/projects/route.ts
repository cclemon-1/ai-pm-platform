import { NextRequest, NextResponse } from 'next/server';
import { generateCryptoPIN } from '@/lib/crypto-pin';
// Assuming Prisma client singleton import
// import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, description, userId = 'usr_demo' } = body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return NextResponse.json(
        { error: 'Project title is required.' },
        { status: 400 }
      );
    }

    // Generate unique 7-character PIN code
    let pinCode = generateCryptoPIN(7);
    
    // In production with Prisma:
    /*
    let isUnique = false;
    let attempts = 0;
    while (!isUnique && attempts < 10) {
      const existing = await prisma.project.findUnique({ where: { pinCode } });
      if (!existing) {
        isUnique = true;
      } else {
        pinCode = generateCryptoPIN(7);
        attempts++;
      }
    }

    const project = await prisma.project.create({
      data: {
        title: title.trim(),
        description: description?.trim() || null,
        pinCode,
        ownerId: userId,
        members: {
          create: {
            userId: userId,
            role: 'OWNER',
            approvedStatus: 'APPROVED'
          }
        }
      },
      include: {
        members: true
      }
    });
    */

    // Response structure
    const newProject = {
      id: `proj_${Date.now().toString(36)}`,
      title: title.trim(),
      description: description?.trim() || 'AI-assisted workspace.',
      pinCode,
      ownerId: userId,
      role: 'OWNER',
      membersCount: 1,
      createdAt: new Date().toISOString()
    };

    return NextResponse.json(
      {
        message: 'Project created successfully.',
        project: newProject
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { error: 'Failed to create project.', details: error.message },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get('userId') || 'usr_demo';

    // In production with Prisma:
    /*
    const memberships = await prisma.projectMember.findMany({
      where: { userId },
      include: {
        project: {
          include: {
            owner: true,
            _count: { select: { members: true } }
          }
        }
      }
    });
    */

    return NextResponse.json({
      projects: []
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: 'Failed to fetch projects.' },
      { status: 500 }
    );
  }
}
