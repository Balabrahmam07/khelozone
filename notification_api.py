"""
FastAPI endpoint to handle booking notifications
Integrate this with your Next.js API routes or run as a separate Python service
"""

from fastapi import FastAPI, HTTPException, BackgroundTasks
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Optional
import uvicorn
import os
from dotenv import load_dotenv
from booking_notification_agent import BookingNotificationAgent

load_dotenv()

app = FastAPI(
    title="KheloZone Booking Notification API",
    description="API for sending booking confirmations via Email and WhatsApp",
    version="1.0.0",
)


# Request model
class BookingDetails(BaseModel):
    booking_id: str
    user_name: str
    user_email: str
    phone_number: str
    sport: str
    academy_name: str
    court_name: str
    date: str
    time: str
    duration: str
    num_players: int = 1
    subtotal: str
    taxes: str
    total_amount: str
    status: str = "CONFIRMED"


class NotificationRequest(BaseModel):
    booking_details: BookingDetails
    send_email: bool = True
    send_whatsapp: bool = True


# Initialize agent
agent = BookingNotificationAgent()


@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "status": "ok",
        "message": "KheloZone Booking Notification Service is running",
    }


@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "service": "booking-notification-api",
        "email_configured": bool(os.getenv("GMAIL_EMAIL")),
        "whatsapp_configured": bool(os.getenv("TWILIO_ACCOUNT_SID")),
    }


@app.post("/send-notification")
async def send_notification(
    request: NotificationRequest, background_tasks: BackgroundTasks
):
    """
    Send booking notification via Email and/or WhatsApp

    Request body:
    ```json
    {
        "booking_details": {
            "booking_id": "BK001",
            "user_name": "Raj Kumar",
            "user_email": "raj@example.com",
            "phone_number": "+91 9876543210",
            "sport": "Bowling Machine",
            "academy_name": "KheloZone Premium",
            "court_name": "Lane 3",
            "date": "2024-03-17",
            "time": "11:00 AM - 12:00 PM",
            "duration": "60 minutes",
            "num_players": 2,
            "subtotal": "₹400",
            "taxes": "₹40",
            "total_amount": "₹440"
        },
        "send_email": true,
        "send_whatsapp": true
    }
    ```
    """
    try:
        booking_dict = request.booking_details.model_dump()

        # Send notification
        result = agent.send_booking_notification(
            user_email=request.booking_details.user_email,
            phone_number=request.booking_details.phone_number,
            booking_details=booking_dict,
            send_email=request.send_email,
            send_whatsapp=request.send_whatsapp,
        )

        return JSONResponse(
            status_code=200,
            content={
                "success": True,
                "message": "Notification sent successfully",
                "result": result,
            },
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to send notification: {str(e)}",
        )


@app.post("/send-bulk")
async def send_bulk_notifications(
    bookings: list[NotificationRequest],
    background_tasks: BackgroundTasks,
):
    """
    Send multiple booking notifications

    Request body:
    ```json
    [
        {
            "booking_details": {...},
            "send_email": true,
            "send_whatsapp": true
        },
        ...
    ]
    ```
    """
    results = []
    failures = []

    try:
        for request in bookings:
            try:
                booking_dict = request.booking_details.model_dump()
                result = agent.send_booking_notification(
                    user_email=request.booking_details.user_email,
                    phone_number=request.booking_details.phone_number,
                    booking_details=booking_dict,
                    send_email=request.send_email,
                    send_whatsapp=request.send_whatsapp,
                )
                results.append(result)
            except Exception as e:
                failures.append(
                    {
                        "booking_id": request.booking_details.booking_id,
                        "error": str(e),
                    }
                )

        return JSONResponse(
            status_code=200,
            content={
                "success": len(failures) == 0,
                "total": len(bookings),
                "successful": len(results),
                "failed": len(failures),
                "results": results,
                "failures": failures,
            },
        )

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Bulk notification failed: {str(e)}",
        )


@app.post("/preview-email")
async def preview_email(booking_details: BookingDetails):
    """Preview HTML bill that will be sent via email"""
    try:
        html_content = agent.generate_bill_html(booking_details.model_dump())
        return JSONResponse(
            status_code=200,
            content={
                "success": True,
                "html": html_content,
                "message": "Email preview generated",
            },
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate preview: {str(e)}",
        )


@app.post("/preview-whatsapp")
async def preview_whatsapp(booking_details: BookingDetails):
    """Preview WhatsApp message that will be sent"""
    try:
        message = agent.generate_whatsapp_message(booking_details.model_dump())
        return JSONResponse(
            status_code=200,
            content={
                "success": True,
                "message": message,
                "char_count": len(message),
                "preview_text": "WhatsApp message preview",
            },
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate preview: {str(e)}",
        )


if __name__ == "__main__":
    port = int(os.getenv("API_PORT", 8000))
    host = os.getenv("API_HOST", "0.0.0.0")

    print(f"\nStarting KheloZone Booking Notification API")
    print(f"Server: http://{host}:{port}")
    print(f"Docs: http://{host}:{port}/docs\n")

    uvicorn.run(
        app,
        host=host,
        port=port,
        reload=os.getenv("DEBUG", "false").lower() == "true",
    )
