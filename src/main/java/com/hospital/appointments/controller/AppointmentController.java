package com.hospital.appointments.controller;

import com.hospital.appointments.model.Appointment;
import com.hospital.appointments.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})  // allow React dev server
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    /**
     * GET /api/appointments
     * Returns all appointments as JSON.
     */
    @GetMapping
    public List<Appointment> getAll() {
        return appointmentService.getAllAppointments();
    }

    /**
     * POST /api/appointments
     * Books a new appointment.
     * Body: { patientName, patientEmail, appointmentDate, doctorId }
     */
    @PostMapping
    public ResponseEntity<Appointment> book(@RequestBody Map<String, Object> body) {
        Appointment appointment = new Appointment();
        appointment.setPatientName((String) body.get("patientName"));
        appointment.setPatientEmail((String) body.get("patientEmail"));
        appointment.setAppointmentDate(
            java.time.LocalDate.parse((String) body.get("appointmentDate"))
        );
        Long doctorId = Long.valueOf(body.get("doctorId").toString());
        Appointment saved = appointmentService.bookAppointment(appointment, doctorId);
        return ResponseEntity.ok(saved);
    }

    /**
     * PUT /api/appointments/cancel/{id}
     * Cancels an appointment by ID.
     */
    @PutMapping("/cancel/{id}")
    public ResponseEntity<Void> cancel(@PathVariable Long id) {
        appointmentService.cancelAppointment(id);
        return ResponseEntity.ok().build();
    }
}
