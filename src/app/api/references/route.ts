import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get('projectId');

    const where: any = { userId: session.user.id };
    if (projectId) {
      where.projectId = projectId;
    }

    const references = await prisma.reference.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        project: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    return NextResponse.json(references);
  } catch (error) {
    console.error('Failed to fetch references:', error);
    return NextResponse.json(
      { error: 'Failed to fetch references' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      title,
      authors,
      journal,
      year,
      doi,
      pmid,
      url,
      abstract,
      keywords,
      projectId,
    } = body;

    // Check if reference already exists
    const existingReference = await prisma.reference.findFirst({
      where: {
        userId: session.user.id,
        OR: [
          pmid ? { pmid } : {},
          doi ? { doi } : {},
          { title, authors: { equals: authors } },
        ].filter(Boolean),
      },
    });

    if (existingReference) {
      return NextResponse.json(
        { error: 'Reference already exists in your library' },
        { status: 409 }
      );
    }

    const reference = await prisma.reference.create({
      data: {
        title,
        authors: authors || [],
        journal,
        year: year ? parseInt(year) : null,
        doi,
        pmid,
        url,
        abstract,
        keywords: keywords || [],
        userId: session.user.id,
        projectId: projectId || null,
      },
    });

    return NextResponse.json(reference, { status: 201 });
  } catch (error) {
    console.error('Failed to create reference:', error);
    return NextResponse.json(
      { error: 'Failed to save reference' },
      { status: 500 }
    );
  }
}
