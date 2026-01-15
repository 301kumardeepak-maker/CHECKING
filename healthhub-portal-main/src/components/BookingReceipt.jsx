import { Button } from "@/components/ui/button";
import { Download, CheckCircle, Calendar, Clock, MapPin, User, Building2, CreditCard } from "lucide-react";
import { useRef } from "react";

export default function BookingReceipt({ booking, onBookAnother }) {
  const receiptRef = useRef(null);

  const handleDownload = () => {
    const receiptContent = `
═══════════════════════════════════════════════════════════
                    MediCare Plus
              OPD APPOINTMENT RECEIPT
═══════════════════════════════════════════════════════════

Booking ID: ${booking.bookingId}
Date: ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}

───────────────────────────────────────────────────────────
                   APPOINTMENT DETAILS
───────────────────────────────────────────────────────────

Patient Name: ${booking.patientName || 'Guest Patient'}
Doctor: ${booking.doctorName}
Specialty: ${booking.specialty}
Hospital: ${booking.hospital}
Location: ${booking.location}

Appointment Date: ${booking.date}
Appointment Time: ${booking.time}

${booking.reason ? `Reason for Visit: ${booking.reason}` : ''}

───────────────────────────────────────────────────────────
                    PAYMENT DETAILS
───────────────────────────────────────────────────────────

Consultation Fee: ₹${booking.fee}
Booking Fee: ₹0
Total Amount: ₹${booking.fee}

Payment Status: CONFIRMED

═══════════════════════════════════════════════════════════

IMPORTANT INSTRUCTIONS:
• Please arrive 15 minutes before your appointment
• Carry a valid ID proof and this receipt
• Bring any previous medical reports if applicable
• Cancellation must be done 24 hours in advance

For assistance, call: 1800-XXX-XXXX
Website: www.medicareplus.in

Thank you for choosing MediCare Plus!

═══════════════════════════════════════════════════════════
    `;

    const blob = new Blob([receiptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MediCare_Receipt_${booking.bookingId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Success Header */}
      <div className="text-center py-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10 mx-auto mb-4">
          <CheckCircle className="h-10 w-10 text-success" />
        </div>
        <h2 className="text-2xl font-bold text-success mb-2">Appointment Confirmed!</h2>
        <p className="text-muted-foreground">Booking ID: <span className="font-mono font-semibold">{booking.bookingId}</span></p>
      </div>

      {/* Receipt Card */}
      <div ref={receiptRef} className="p-6 rounded-xl bg-card card-shadow border-2 border-dashed border-primary/20">
        <div className="flex items-center justify-between mb-6 pb-4 border-b">
          <div>
            <h3 className="font-bold text-lg text-primary">MediCare Plus</h3>
            <p className="text-xs text-muted-foreground">OPD Appointment Receipt</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Generated on</p>
            <p className="text-sm font-medium">{new Date().toLocaleDateString('en-IN')}</p>
          </div>
        </div>

        <div className="grid gap-4 text-sm">
          <div className="flex items-start gap-3">
            <User className="h-4 w-4 text-primary mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">Doctor</p>
              <p className="font-medium">{booking.doctorName}</p>
              <p className="text-xs text-muted-foreground">{booking.specialty}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Building2 className="h-4 w-4 text-primary mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">Hospital</p>
              <p className="font-medium">{booking.hospital}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 text-primary mt-0.5" />
            <div>
              <p className="text-muted-foreground text-xs">Location</p>
              <p className="font-medium">{booking.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <Calendar className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <p className="text-muted-foreground text-xs">Date</p>
                <p className="font-medium">{booking.date}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <p className="text-muted-foreground text-xs">Time</p>
                <p className="font-medium">{booking.time}</p>
              </div>
            </div>
          </div>

          {booking.reason && (
            <div className="p-3 rounded-lg bg-muted/50">
              <p className="text-muted-foreground text-xs mb-1">Reason for Visit</p>
              <p className="font-medium">{booking.reason}</p>
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t mt-2">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Consultation Fee</span>
            </div>
            <span className="font-bold text-lg text-primary">₹{booking.fee}</span>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
          <p className="text-xs font-medium text-warning-foreground mb-2">Important Instructions:</p>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Please arrive 15 minutes before your appointment</li>
            <li>• Carry a valid ID proof and this receipt</li>
            <li>• Bring any previous medical reports if applicable</li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={handleDownload} className="flex-1">
          <Download className="mr-2 h-4 w-4" />
          Download Receipt
        </Button>
        <Button variant="outline" onClick={onBookAnother} className="flex-1">
          Book Another Appointment
        </Button>
      </div>
    </div>
  );
}
