package com.hospital.appointments.controller;

import com.hospital.appointments.model.Doctor;
import com.hospital.appointments.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})  // allow React dev server
public class DoctorController {

    @Autowired
    private AppointmentService appointmentService;

    /**
     * GET /api/doctors
     * Returns all doctors as JSON.
     */
    @GetMapping
    public List<Doctor> getAllDoctors() {
        return appointmentService.getAllDoctors();
    }
}
