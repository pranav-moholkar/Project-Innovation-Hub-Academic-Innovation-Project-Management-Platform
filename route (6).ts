import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { getSession } from '@/lib/auth/jwt';
import { randomUUID } from 'crypto';

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');
    const departmentId = searchParams.get('departmentId');

    const where: Record<string, unknown> = {};

    if (status) where.status = status;
    if (departmentId) where.departmentId = departmentId;

    // Students see only their projects
    if (session.role === 'STUDENT' || session.role === 'TEAM_LEADER') {
      const memberships = await prisma.projectMembers.findMany({
        where: { userId: session.userId },
        select: { projectId: true },
      });
      where.id = { in: memberships.map((m) => m.projectId) };
    }

    const [projects, total] = await Promise.all([
      prisma.projects.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { updatedAt: 'desc' },
      }),
      prisma.projects.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: { projects, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } },
    });
  } catch (error) {
    console.error('Get projects error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to fetch projects' } },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: { code: 'UNAUTHORIZED', message: 'Not authenticated' } },
        { status: 401 }
      );
    }

    if (!['STUDENT', 'TEAM_LEADER'].includes(session.role)) {
      return NextResponse.json(
        { success: false, error: { code: 'FORBIDDEN', message: 'Only students can create projects' } },
        { status: 403 }
      );
    }

    const body = await request.json();

    const project = await prisma.projects.create({
      data: {
        id: randomUUID(),
        projectCode: body.projectCode,
        title: body.title,
        slug: body.title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now(),
        problemStatement: body.problemStatement,
        description: body.proposedSolution,
        domain: body.domain,
        departmentId: body.departmentId,
        academicYear: body.academicYear,
        projectType: body.projectType,
        status: 'DRAFT',
        expectedOutcome: body.expectedOutcome,
        budgetEstimate: parseFloat(body.budgetEstimate) || 0,
        currentTRL: body.trl as any,
        targetTRL: body.targetTRL as any,
        sdgIds: body.sdgIds ? body.sdgIds.split(',').map((s: string) => s.trim()) : [],
        nationalPriorityIds: body.nationalPriorities ? body.nationalPriorities.split(',').map((s: string) => s.trim()) : [],
        technologyIds: body.technologies ? body.technologies.split(',').map((s: string) => s.trim()) : [],
        keywords: body.keywords ? body.keywords.split(',').map((s: string) => s.trim()) : [],
        createdBy: session.userId,
      },
    });

    // Add creator as team leader
    await prisma.projectMembers.create({
      data: {
        id: randomUUID(),
        projectId: project.id,
        userId: session.userId,
        role: 'TEAM_LEADER',
      },
    });

    return NextResponse.json({ success: true, data: project });
  } catch (error) {
    console.error('Create project error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'Failed to create project' } },
      { status: 500 }
    );
  }
}