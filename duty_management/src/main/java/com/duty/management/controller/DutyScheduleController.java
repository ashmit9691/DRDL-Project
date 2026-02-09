package com.duty.management.controller;

import com.duty.management.dto.DutyResponse;
import com.duty.management.repository.DutyScheduleRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/duties")
@CrossOrigin(origins = "http://localhost:3000")
public class DutyScheduleController {

    private final DutyScheduleRepository repository;

    public DutyScheduleController(DutyScheduleRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<DutyResponse> getDuties() {
        return repository.fetchDutyForUI();
    }
}
