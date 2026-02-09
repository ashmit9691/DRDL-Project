package com.duty.management.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "officers")
public class Officer {

    @Id
    @Column(name = "pers_no")
    private Integer persNo;

    @Column(name = "officer_name")
    private String officerName;

    @Column(name = "directorate")
    private String directorate;

    // ===== Getters & Setters =====

    public Integer getPersNo() {
        return persNo;
    }

    public void setPersNo(Integer persNo) {
        this.persNo = persNo;
    }

    public String getOfficerName() {
        return officerName;
    }

    public void setOfficerName(String officerName) {
        this.officerName = officerName;
    }

    public String getDirectorate() {
        return directorate;
    }

    public void setDirectorate(String directorate) {
        this.directorate = directorate;
    }
}
