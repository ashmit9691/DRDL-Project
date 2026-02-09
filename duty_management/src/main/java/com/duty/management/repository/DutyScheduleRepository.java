package com.duty.management.repository;

import com.duty.management.dto.DutyResponse;
import com.duty.management.entity.DutySchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface DutyScheduleRepository
        extends JpaRepository<DutySchedule, Integer> {

                @Query("""
                        SELECT new com.duty.management.dto.DutyResponse(
                            d.dutyNo,
                            d.dutyDate,
                            d.dutyDay,
                            d.dutyPoint,
                            d.dutyShift,
                            o.persNo,
                            o.officerName,
                            o.directorate,
                            o2.persNo,
                            o2.officerName,
                            o2.directorate
                        )
                        FROM DutySchedule d
                        JOIN Officer o ON d.persNo = o.persNo
                        JOIN Officer o2 ON d.standbyOfficer = o2.officerName
                        ORDER BY d.dutyDate, d.dutyShift
                    """)
                    List<DutyResponse> fetchDutyForUI();
                    
}
