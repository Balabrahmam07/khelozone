/**
 * useBookingNotification Hook
 * Handles sending booking notifications via the API
 * 
 * Usage:
 * const { sendNotification, loading, error } = useBookingNotification();
 * await sendNotification(bookingDetails, { send_email: true, send_whatsapp: true });
 */

'use client';

import { useState } from 'react';

interface BookingDetailsInput {
  booking_id: string;
  user_name: string;
  user_email: string;
  phone_number: string;
  sport: string;
  academy_name: string;
  court_name: string;
  date: string;
  time: string;
  duration: string;
  num_players?: number;
  subtotal: string;
  taxes: string;
  total_amount: string;
  status?: string;
}

interface NotificationOptions {
  send_email?: boolean;
  send_whatsapp?: boolean;
}

interface NotificationResponse {
  success: boolean;
  message: string;
  result?: {
    booking_id: string;
    user_name: string;
    email_sent: boolean;
    whatsapp_sent: boolean;
    timestamp: string;
  };
  error?: string;
}

export function useBookingNotification() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastResponse, setLastResponse] = useState<NotificationResponse | null>(null);

  const sendNotification = async (
    bookingDetails: BookingDetailsInput,
    options: NotificationOptions = { send_email: true, send_whatsapp: true }
  ): Promise<NotificationResponse> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/send-booking-notification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          booking_details: bookingDetails,
          send_email: options.send_email !== false,
          send_whatsapp: options.send_whatsapp !== false,
        }),
      });

      const data: NotificationResponse = await response.json();

      if (!response.ok) {
        const errorMsg = data.error || `Error: ${response.statusText}`;
        setError(errorMsg);
        return { success: false, message: errorMsg, error: errorMsg };
      }

      setLastResponse(data);
      return data;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMsg);
      return { success: false, message: errorMsg, error: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const clearError = () => setError(null);

  return {
    sendNotification,
    loading,
    error,
    lastResponse,
    clearError,
  };
}

/**
 * Utility function to format booking details for notification
 */
export function formatBookingDetails(booking: any): BookingDetailsInput {
  return {
    booking_id: booking.id || booking.booking_id,
    user_name: booking.userName || booking.user_name,
    user_email: booking.email || booking.user_email,
    phone_number: booking.phone || booking.phone_number,
    sport: booking.sport,
    academy_name: booking.academy || booking.academy_name || 'KheloZone Premium',
    court_name: booking.court || booking.court_name,
    date: booking.date,
    time: booking.time,
    duration: booking.duration || '60 minutes',
    num_players: booking.players || booking.num_players || 1,
    subtotal: booking.amount || booking.subtotal,
    taxes: booking.taxes || '₹40',
    total_amount: booking.total || booking.total_amount || booking.amount,
    status: booking.status || 'CONFIRMED',
  };
}
