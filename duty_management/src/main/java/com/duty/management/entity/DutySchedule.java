package com.duty.management.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "duty_schedule")
public class DutySchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer dutyNo;

    private LocalDate dutyDate;
    private String dutyDay;
    private String dutyPoint;
    private String dutyShift;

    @Column(name = "pers_no")
    private Integer persNo;   // 🔒 INTERNAL ONLY

    private String standbyOfficer;

    // getters & setters
}
