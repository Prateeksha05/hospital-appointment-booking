package com.hospital.appointments.config;

import com.hospital.appointments.model.Doctor;
import com.hospital.appointments.repository.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Seeds the database with sample doctors on first startup.
 * Spring JPA's ddl-auto=update means this only inserts if the table is empty.
 */
@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedDoctors(DoctorRepository doctorRepository) {
        return args -> {
            if (doctorRepository.count() == 0) {
                doctorRepository.save(new Doctor("Dr. Anil Sharma", "Cardiologist"));
                doctorRepository.save(new Doctor("Dr. Priya Mehta", "Neurologist"));
                doctorRepository.save(new Doctor("Dr. Ravi Kumar", "Orthopedic Surgeon"));
                doctorRepository.save(new Doctor("Dr. Sunita Rao", "Pediatrician"));
                doctorRepository.save(new Doctor("Dr. Vikram Nair", "General Physician"));
                System.out.println("✅ Sample doctors seeded into the database.");
            }
        };
    }
}
