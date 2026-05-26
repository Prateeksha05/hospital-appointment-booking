package com.hospital.appointments.service;

import com.hospital.appointments.model.Appointment;
import com.hospital.appointments.model.Doctor;
import com.hospital.appointments.repository.AppointmentRepository;
import com.hospital.appointments.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    // ── Appointment operations ──────────────────────────────────────────────

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public List<Appointment> getBookedAppointments() {
        return appointmentRepository.findByStatus("BOOKED");
    }

    /**
     * Books a new appointment.
     * Looks up the Doctor by ID so the @ManyToOne relationship is persisted correctly.
     */
    public Appointment bookAppointment(Appointment appointment, Long doctorId) {
        Doctor doctor = doctorRepository.findById(doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
        appointment.setDoctor(doctor);
        appointment.setStatus("BOOKED");
        return appointmentRepository.save(appointment);
    }

    /**
     * Cancels an appointment by setting its status to CANCELLED.
     * Does NOT delete the record — keeps history intact.
     */
    public void cancelAppointment(Long id) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
        appointment.setStatus("CANCELLED");
        appointmentRepository.save(appointment);
    }

    // ── Doctor operations ───────────────────────────────────────────────────

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + id));
    }
}
