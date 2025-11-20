package com.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Entity.Feedback;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

}


