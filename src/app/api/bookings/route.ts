import { NextRequest, NextResponse } from 'next/server';
import { getBookings, addBooking, updateBookingStatus, deleteBooking } from '@/lib/store';

export async function GET() {
  const data = getBookings();
  return NextResponse.json({ success: true, bookings: data });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerName, phone, address, appliance, problem, preferredDate, preferredTime, imageUrl } = body;

    if (!customerName || !phone || !address || !appliance || !problem) {
      return NextResponse.json(
        { success: false, message: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const booking = addBooking({
      customerName,
      phone,
      address,
      appliance,
      problem,
      preferredDate: preferredDate || new Date().toISOString().split('T')[0],
      preferredTime: preferredTime || 'Morning (9 AM - 12 PM)',
      imageUrl: imageUrl || ''
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you! We have received your request and will contact you soon.',
      booking
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Server error processing booking.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: 'Booking ID and status required.' },
        { status: 400 }
      );
    }

    const updated = updateBookingStatus(id, status);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Booking not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, booking: updated });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Update failed.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, message: 'ID required' }, { status: 400 });
    }

    deleteBooking(id);
    return NextResponse.json({ success: true, message: 'Booking deleted successfully.' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Delete failed.' }, { status: 500 });
  }
}
