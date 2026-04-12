"""
KheloZone Booking Notification Agent
Sends booking details via Email (Gmail) and WhatsApp (Twilio)
"""

import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from typing import Dict, Optional
import requests
import json
from dotenv import load_dotenv

load_dotenv()


class BookingNotificationAgent:
    """Handles sending booking confirmations via Email and WhatsApp"""

    def __init__(
        self,
        gmail_email: str = None,
        gmail_password: str = None,
        twilio_account_sid: str = None,
        twilio_auth_token: str = None,
        twilio_whatsapp_number: str = None,
    ):
        """
        Initialize the notification agent

        Args:
            gmail_email: Gmail address for sending emails
            gmail_password: Gmail app password (not regular password)
            twilio_account_sid: Twilio Account SID
            twilio_auth_token: Twilio Auth Token
            twilio_whatsapp_number: Twilio WhatsApp business number
        """
        self.gmail_email = gmail_email or os.getenv("GMAIL_EMAIL")
        self.gmail_password = gmail_password or os.getenv("GMAIL_PASSWORD")
        self.twilio_account_sid = (
            twilio_account_sid or os.getenv("TWILIO_ACCOUNT_SID")
        )
        self.twilio_auth_token = (
            twilio_auth_token or os.getenv("TWILIO_AUTH_TOKEN")
        )
        self.twilio_whatsapp_number = (
            twilio_whatsapp_number or os.getenv("TWILIO_WHATSAPP_NUMBER")
        )

    def generate_bill_html(self, booking_details: Dict) -> str:
        """Generate HTML bill template for email"""
        return f"""
        <html>
            <head>
                <style>
                    * {{ margin: 0; padding: 0; }}
                    body {{ font-family: 'Arial', sans-serif; background-color: #f5f5f5; }}
                    .container {{ max-width: 600px; margin: 20px auto; background: white; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }}
                    .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
                    .logo {{ font-size: 28px; font-weight: bold; margin-bottom: 10px; }}
                    .content {{ padding: 30px; }}
                    .section {{ margin-bottom: 30px; }}
                    .section-title {{ font-size: 16px; font-weight: bold; color: #333; margin-bottom: 15px; border-bottom: 2px solid #667eea; padding-bottom: 10px; }}
                    .detail-row {{ display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }}
                    .detail-label {{ font-weight: 600; color: #555; }}
                    .detail-value {{ color: #333; }}
                    .bill-section {{ background: #f9f9f9; padding: 20px; border-radius: 8px; }}
                    .bill-row {{ display: flex; justify-content: space-between; padding: 8px 0; }}
                    .total-row {{ display: flex; justify-content: space-between; padding: 12px 0; border-top: 2px solid #667eea; margin-top: 15px; font-weight: bold; font-size: 18px; }}
                    .footer {{ text-align: center; padding: 20px; background: #f5f5f5; color: #666; font-size: 12px; border-radius: 0 0 10px 10px; }}
                    .status {{ display: inline-block; padding: 8px 16px; border-radius: 20px; font-weight: bold; }}
                    .status-confirmed {{ background: #d4edda; color: #155724; }}
                    .highlight {{ color: #667eea; font-weight: bold; }}
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <div class="logo">🏟️ KheloZone</div>
                        <p style="font-size: 14px; opacity: 0.9;">Booking Confirmation</p>
                    </div>
                    
                    <div class="content">
                        <div class="section">
                            <p>Hi <span class="highlight">{booking_details.get('user_name', 'Guest')}</span>,</p>
                            <p style="margin-top: 10px; color: #666;">Thank you for booking with KheloZone! Your reservation has been confirmed. Here are your booking details:</p>
                        </div>

                        <div class="section">
                            <div class="section-title">📋 Booking Details</div>
                            <div class="detail-row">
                                <span class="detail-label">Booking ID:</span>
                                <span class="detail-value">{booking_details.get('booking_id', 'N/A')}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Sport:</span>
                                <span class="detail-value">{booking_details.get('sport', 'N/A')}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Academy:</span>
                                <span class="detail-value">{booking_details.get('academy_name', 'N/A')}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Court/Lane:</span>
                                <span class="detail-value">{booking_details.get('court_name', 'N/A')}</span>
                            </div>
                        </div>

                        <div class="section">
                            <div class="section-title">📅 Date & Time</div>
                            <div class="detail-row">
                                <span class="detail-label">Date:</span>
                                <span class="detail-value">{booking_details.get('date', 'N/A')}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Time:</span>
                                <span class="detail-value">{booking_details.get('time', 'N/A')}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Duration:</span>
                                <span class="detail-value">{booking_details.get('duration', 'N/A')}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Players:</span>
                                <span class="detail-value">{booking_details.get('num_players', '1')}</span>
                            </div>
                        </div>

                        <div class="section">
                            <div class="section-title">💳 Billing</div>
                            <div class="bill-section">
                                <div class="bill-row">
                                    <span>Subtotal:</span>
                                    <span>{booking_details.get('subtotal', '₹0')}</span>
                                </div>
                                <div class="bill-row">
                                    <span>Taxes & Fees:</span>
                                    <span>{booking_details.get('taxes', '₹0')}</span>
                                </div>
                                <div class="total-row">
                                    <span>Total Amount:</span>
                                    <span>{booking_details.get('total_amount', '₹0')}</span>
                                </div>
                                <div style="margin-top: 15px; text-align: center;">
                                    <span class="status status-confirmed">
                                        ✓ {booking_details.get('status', 'CONFIRMED').upper()}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div class="section" style="background: #f0f7ff; padding: 15px; border-radius: 8px; border-left: 4px solid #667eea;">
                            <strong>⏰ Important:</strong>
                            <p style="margin-top: 8px; font-size: 14px; color: #333;">
                                Please arrive 10 minutes before your scheduled time. Cancellations must be done 4 hours before the booking time.
                            </p>
                        </div>

                        <div class="section">
                            <p style="color: #666; font-size: 14px;">
                                For any queries or cancellations, contact our support team:
                            </p>
                            <p style="margin-top: 10px; color: #667eea; font-weight: bold;">
                                📞 +91-XXXX-XXXX-XX | 📧 support@khelozone.com
                            </p>
                        </div>
                    </div>

                    <div class="footer">
                        <p>KheloZone - Book Your Perfect Game</p>
                        <p style="margin-top: 8px;">© {datetime.now().year} KheloZone. All rights reserved.</p>
                    </div>
                </div>
            </body>
        </html>
        """

    def generate_whatsapp_message(self, booking_details: Dict) -> str:
        """Generate WhatsApp message for booking confirmation"""
        message = f"""
🏟️ *KheloZone - Booking Confirmation*

Hi {booking_details.get('user_name', 'Guest')}!

Your booking has been confirmed:

*📋 Booking Details:*
📌 ID: {booking_details.get('booking_id', 'N/A')}
⚽ Sport: {booking_details.get('sport', 'N/A')}
🏢 Academy: {booking_details.get('academy_name', 'N/A')}
🏑 Court: {booking_details.get('court_name', 'N/A')}

*📅 Date & Time:*
📆 Date: {booking_details.get('date', 'N/A')}
🕐 Time: {booking_details.get('time', 'N/A')}
⏱️ Duration: {booking_details.get('duration', 'N/A')}

*💳 Total Amount: {booking_details.get('total_amount', '₹0')}*

⏰ *Arrive 10 mins before time*
❌ *Cancellation before 4 hours for refund*

For support: support@khelozone.com
        """
        return message.strip()

    def send_email(
        self,
        recipient_email: str,
        booking_details: Dict,
        send_copy_to: Optional[str] = None,
    ) -> bool:
        """
        Send booking confirmation email

        Args:
            recipient_email: Recipient email address
            booking_details: Dictionary containing booking information
            send_copy_to: Optional email address to send a copy

        Returns:
            bool: True if successful, False otherwise
        """
        try:
            if not self.gmail_email or not self.gmail_password:
                print("❌ Gmail credentials not configured")
                return False

            # Create email
            msg = MIMEMultipart("alternative")
            msg["Subject"] = f"KheloZone - Booking Confirmation #{booking_details.get('booking_id', 'N/A')}"
            msg["From"] = self.gmail_email
            msg["To"] = recipient_email

            # Create HTML content
            html_content = self.generate_bill_html(booking_details)
            html_part = MIMEText(html_content, "html")
            msg.attach(html_part)

            # Connect to Gmail SMTP and send
            server = smtplib.SMTP_SSL("smtp.gmail.com", 465)
            server.login(self.gmail_email, self.gmail_password)
            server.send_message(msg)

            # Send copy if email provided
            if send_copy_to:
                msg["To"] = send_copy_to
                server.send_message(msg)

            server.quit()
            print(
                f"✅ Email sent successfully to {recipient_email}",
                flush=True,
            )
            return True

        except smtplib.SMTPAuthenticationError:
            print(
                "❌ Gmail authentication failed. Check email and app password.",
                flush=True,
            )
            return False
        except Exception as e:
            print(f"❌ Email sending failed: {str(e)}", flush=True)
            return False

    def send_whatsapp(
        self, phone_number: str, booking_details: Dict
    ) -> bool:
        """
        Send booking confirmation via WhatsApp using Twilio

        Args:
            phone_number: Recipient phone number (international format)
            booking_details: Dictionary containing booking information

        Returns:
            bool: True if successful, False otherwise
        """
        try:
            if (
                not self.twilio_account_sid
                or not self.twilio_auth_token
                or not self.twilio_whatsapp_number
            ):
                print("❌ Twilio credentials not configured")
                return False

            message_body = self.generate_whatsapp_message(booking_details)

            # Prepare WhatsApp API call
            url = f"https://api.twilio.com/2010-04-01/Accounts/{self.twilio_account_sid}/Messages.json"

            # Format phone number for WhatsApp (ensure it starts with whatsapp:)
            to_number = (
                f"whatsapp:{phone_number}"
                if not phone_number.startswith("whatsapp:")
                else phone_number
            )
            from_number = self.twilio_whatsapp_number

            data = {
                "From": from_number,
                "To": to_number,
                "Body": message_body,
            }

            # Send via Twilio
            response = requests.post(
                url,
                data=data,
                auth=(self.twilio_account_sid, self.twilio_auth_token),
            )

            if response.status_code in [200, 201]:
                print(
                    f"✅ WhatsApp message sent successfully to {phone_number}",
                    flush=True,
                )
                return True
            else:
                print(
                    f"❌ WhatsApp sending failed: {response.text}",
                    flush=True,
                )
                return False

        except Exception as e:
            print(f"❌ WhatsApp sending error: {str(e)}", flush=True)
            return False

    def send_booking_notification(
        self,
        user_email: str,
        phone_number: str,
        booking_details: Dict,
        send_email: bool = True,
        send_whatsapp: bool = True,
    ) -> Dict:
        """
        Send complete booking notification via Email and/or WhatsApp

        Args:
            user_email: User email address
            phone_number: User phone number
            booking_details: Dictionary with booking information
            send_email: Whether to send email
            send_whatsapp: Whether to send WhatsApp

        Returns:
            Dictionary with results
        """
        results = {
            "booking_id": booking_details.get("booking_id", "N/A"),
            "user_name": booking_details.get("user_name", "User"),
            "email_sent": False,
            "whatsapp_sent": False,
            "timestamp": datetime.now().isoformat(),
        }

        if send_email:
            results["email_sent"] = self.send_email(user_email, booking_details)

        if send_whatsapp:
            results["whatsapp_sent"] = self.send_whatsapp(phone_number, booking_details)

        # Log final results
        print(
            f"\n📊 Notification Summary for {booking_details.get('booking_id', 'N/A')}:"
        )
        print(
            f"   📧 Email: {'✅ Sent' if results['email_sent'] else '❌ Failed'}"
        )
        print(
            f"   📱 WhatsApp: {'✅ Sent' if results['whatsapp_sent'] else '❌ Failed'}"
        )

        return results


# Example usage and testing
def main():
    """Test the booking notification agent"""

    # Initialize agent
    agent = BookingNotificationAgent()

    # Sample booking details
    sample_booking = {
        "booking_id": "BK001",
        "user_name": "Raj Kumar",
        "sport": "Bowling Machine",
        "academy_name": "KheloZone Premium",
        "court_name": "Lane 3",
        "date": "2024-03-17",
        "time": "11:00 AM - 12:00 PM",
        "duration": "60 minutes",
        "num_players": "2",
        "subtotal": "₹400",
        "taxes": "₹40",
        "total_amount": "₹440",
        "status": "CONFIRMED",
    }

    # Send notification
    # Uncomment to test (requires proper credentials)
    # results = agent.send_booking_notification(
    #     user_email="raj@example.com",
    #     phone_number="+91 9876543210",
    #     booking_details=sample_booking,
    #     send_email=True,
    #     send_whatsapp=True
    # )
    # print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()
