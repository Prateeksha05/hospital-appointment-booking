package com.hospital.appointments.repository;

import com.hospital.appointments.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Spring Data JPA auto-generates the SQL from the method name
    List<Appointment> findByStatus(String status);

    List<Appointment> findByDoctorId(Long doctorId);
}
