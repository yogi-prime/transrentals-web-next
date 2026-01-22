import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth/auth-options';
import { prisma } from '@/lib/db/prisma';
import { transformPrismaResponse } from '@/lib/utils/api-transform';

import logger from '@/lib/security/logger';
export const dynamic = 'force-dynamic';

// GET - Get single vendor with full details
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const vendor = await prisma.vendors.findUnique({
      where: { id },
      include: {
        documents: {
          include: {
            verifiedBy: {
              select: { id: true, name: true, email: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        serviceRequests: {
          include: {
            service: true,
            reviewedBy: {
              select: { id: true, name: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        locationRequests: {
          include: {
            location: {
              select: {
                id: true,
                name: true,
                slug: true,
                parentId: true,
                parent: {
                  select: { name: true },
                },
              },
            },
            reviewedBy: {
              select: { id: true, name: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        vendor_approved_services: {
          include: {
            service: true,
          },
        },
        vendor_approved_locations: {
          include: {
            location: {
              include: {
                parent: {
                  select: { name: true },
                },
              },
            },
          },
        },
        approvedBy: {
          select: { id: true, name: true, email: true },
        },
        _count: {
          select: {
            fleets: true,
          },
        },
      },
    });

    if (!vendor) {
      return NextResponse.json({ error: 'Vendor not found' }, { status: 404 });
    }

    // Remove password
    const { password, ...safeVendor } = vendor;

    return NextResponse.json(safeVendor);
  } catch (error: any) {
    logger.error('Get vendor error', error);
    return NextResponse.json(
      { error: 'Failed to fetch vendor', details: error?.message },
      { status: 500 }
    );
  }
}

// PUT - Update vendor status (approve/reject/suspend)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const currentUser = await prisma.admin_users.findUnique({
      where: { id: session.user.id },
    });

    if (!currentUser || !['SUPER_ADMIN', 'ADMIN', 'MANAGER'].includes(currentUser.role)) {
      return NextResponse.json({ error: 'Access denied' }, { status: 403 });
    }

    const { id } = await params;
    const body = await request.json();
    const { action, rejectionReason } = body;

    const vendor = await prisma.vendors.findUnique({
      where: { id },
    });

    if (!vendor) {
      return NextResponse.json({ error: 'Vendor not found' }, { status: 404 });
    }

    let updateData: any = {};

    switch (action) {
      case 'APPROVE':
        updateData = {
          status: 'APPROVED',
          approvedAt: new Date(),
          approvedById: session.user.id,
          rejectionReason: null,
        };
        break;
      case 'REJECT':
        if (!rejectionReason) {
          return NextResponse.json({ error: 'Rejection reason is required' }, { status: 400 });
        }
        updateData = {
          status: 'REJECTED',
          rejectionReason,
          approvedAt: null,
          approvedById: session.user.id,
        };
        break;
      case 'SUSPEND':
        updateData = {
          status: 'SUSPENDED',
        };
        break;
      case 'UNSUSPEND':
        updateData = {
          status: 'APPROVED',
        };
        break;
      case 'BLOCK':
        updateData = {
          status: 'BLOCKED',
        };
        break;
      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    const updatedVendor = await prisma.vendors.update({
      where: { id },
      data: updateData,
    });

    const { password, ...safeVendor } = updatedVendor;

    return NextResponse.json(safeVendor);
  } catch (error: any) {
    logger.error('Update vendor error', error);
    return NextResponse.json(
      { error: 'Failed to update vendor', details: error?.message },
      { status: 500 }
    );
  }
}
