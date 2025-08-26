import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const reference = await prisma.reference.findFirst({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    });

    if (!reference) {
      return NextResponse.json({ error: 'Reference not found' }, { status: 404 });
    }

    await prisma.reference.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: 'Reference deleted successfully' });
  } catch (error) {
    console.error('Failed to delete reference:', error);
    return NextResponse.json(
      { error: 'Failed to delete reference' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const reference = await prisma.reference.findFirst({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    });

    if (!reference) {
      return NextResponse.json({ error: 'Reference not found' }, { status: 404 });
    }

    const updatedReference = await prisma.reference.update({
      where: { id: params.id },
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
        projectId: projectId || null,
      },
    });

    return NextResponse.json(updatedReference);
  } catch (error) {
    console.error('Failed to update reference:', error);
    return NextResponse.json(
      { error: 'Failed to update reference' },
      { status: 500 }
    );
  }
}
