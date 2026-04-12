import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * API Route: POST /api/send-booking-notification
 * Sends booking confirmation via Email and WhatsApp
 * 
 * Request body:
 * {
 *   "booking_details": {...},
 *   "send_email": true,
 *   "send_whatsapp": true
 * }
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { booking_details, send_email = true, send_whatsapp = true } = body;

    if (!booking_details) {
      return NextResponse.json(
        { error: 'Missing booking_details' },
        { status: 400 }
      );
    }

    // Get Python API URL from environment or use default
    const pythonApiUrl = process.env.NOTIFICATION_API_URL || 'http://localhost:8000';

    // Forward to Python API
    const response = await fetch(`${pythonApiUrl}/send-notification`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        booking_details,
        send_email,
        send_whatsapp,
      }),
    });

    if (!response.ok) {
      let error: any = {};
      try {
        error = await response.json();
      } catch (e) {
        error = { detail: `HTTP ${response.status}: ${response.statusText}` };
      }
      return NextResponse.json(
        { error: error.detail || 'Failed to send notification', success: false },
        { status: response.status }
      );
    }

    let data: any = {};
    try {
      data = await response.json();
    } catch (e) {
      data = { success: true, message: 'Notification sent successfully' };
    }

    return NextResponse.json({ ...data, success: true });
  } catch (error: any) {
    console.error('Notification API Error:', error);

    // Check if Python API is not running (Node 20+ throws "fetch failed")
    if (error.message?.includes('ECONNREFUSED') || error.message?.includes('fetch failed') || error.cause?.code === 'ECONNREFUSED') {
      return NextResponse.json(
        {
          error: 'Notification service not running. Please start the Python API.',
          hint: 'Run: python notification_api.py',
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * API Route: GET /api/send-booking-notification
 * Health check endpoint
 */
export async function GET(request: NextRequest) {
  try {
    const pythonApiUrl = process.env.NOTIFICATION_API_URL || 'http://localhost:8000';

    const response = await fetch(`${pythonApiUrl}/health`);
    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { status: 'offline', message: 'Notification service is not running' },
      { status: 503 }
    );
  }
}
