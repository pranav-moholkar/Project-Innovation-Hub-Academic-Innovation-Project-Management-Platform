import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import bcrypt from 'bcryptjs';
import { createToken, setAuthCookie } from '@/lib/auth/jwt';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password, role, departmentId, rollNumber, registrationNumber, year, semester } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: { code: 'MISSING_CREDENTIALS', message: 'Email and password are required' } },
        { status: 400 }
      );
    }

    const existingUser = await prisma.users.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: { code: 'EMAIL_EXISTS', message: 'Email already registered' } },
        { status: 409 }
      );
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.users.create({
      data: {
        name,
        email,
        passwordHash,
        role: role || 'STUDENT',
        departmentId: departmentId || 'default',
        status: 'active',
      },
    });

    if (role === 'STUDENT' && rollNumber) {
      await prisma.students.create({
        data: {
          userId: user.id,
          rollNumber,
          registrationNumber: registrationNumber || '',
          year: year || 1,
          semester: semester || '1',
          skills: '[]',
          interests: '[]',
          certifications: '[]',
        },
      });
    }

    const token = await createToken({
      userId: user.id,
      email: user.email,
      role: user.role,
      departmentId: user.departmentId,
    });

    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          departmentId: user.departmentId,
        },
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'An error occurred during registration' } },
      { status: 500 }
    );
  }
}