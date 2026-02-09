package com.duty.management.controller;

import com.duty.management.entity.Officer;
import com.duty.management.repository.OfficerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/officers")
public class OfficerController {

    private final OfficerRepository repository;

    public OfficerController(OfficerRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Officer> getAllOfficers() {
        return repository.findAll();
    }

    @PostMapping
    public Officer addOfficer(@RequestBody Officer officer) {
        return repository.save(officer);
    }
}
