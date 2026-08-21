import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();

    // Default owner password / passcode for admin access
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

    if (password === ADMIN_PASSWORD) {
      return NextResponse.json({
        success: true,
        token: 'admin-authenticated-session-token',
        message: 'Admin authentication successful.'
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid password or PIN.' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Authentication error.' },
      { status: 500 }
    );
  }
}
