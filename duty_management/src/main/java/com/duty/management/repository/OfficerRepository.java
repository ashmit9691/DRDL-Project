package com.duty.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.duty.management.entity.Officer;

public interface OfficerRepository extends JpaRepository<Officer, Integer> {
}
