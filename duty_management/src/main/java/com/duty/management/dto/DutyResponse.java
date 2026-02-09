package com.duty.management.dto;

public class DutyResponse {

    private String dutyDate;
    private String dutyDay;
    private String dutyPoint;
    private String dutyShift;
    private String workingDirectorate;

    private String workingPersNo;
    private String workingOfficerName;

    private String standbyPersNo;
    private String standbyOfficerName;

    public String getDutyDate() {
        return dutyDate;
    }

    public void setDutyDate(String dutyDate) {
        this.dutyDate = dutyDate;
    }

    public String getDutyDay() {
        return dutyDay;
    }

    public void setDutyDay(String dutyDay) {
        this.dutyDay = dutyDay;
    }

    public String getDutyPoint() {
        return dutyPoint;
    }

    public void setDutyPoint(String dutyPoint) {
        this.dutyPoint = dutyPoint;
    }

    public String getDutyShift() {
        return dutyShift;
    }

    public void setDutyShift(String dutyShift) {
        this.dutyShift = dutyShift;
    }

    public String getWorkingDirectorate() {
        return workingDirectorate;
    }

    public void setWorkingDirectorate(String workingDirectorate) {
        this.workingDirectorate = workingDirectorate;
    }

    public String getWorkingPersNo() {
        return workingPersNo;
    }

    public void setWorkingPersNo(String workingPersNo) {
        this.workingPersNo = workingPersNo;
    }

    public String getWorkingOfficerName() {
        return workingOfficerName;
    }

    public void setWorkingOfficerName(String workingOfficerName) {
        this.workingOfficerName = workingOfficerName;
    }

    public String getStandbyPersNo() {
        return standbyPersNo;
    }

    public void setStandbyPersNo(String standbyPersNo) {
        this.standbyPersNo = standbyPersNo;
    }

    public String getStandbyOfficerName() {
        return standbyOfficerName;
    }

    public void setStandbyOfficerName(String standbyOfficerName) {
        this.standbyOfficerName = standbyOfficerName;
    }
}
