package com.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Entity.Feedback;
import com.Repository.FeedbackRepository;
import com.Service.EmailService;


@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    @Autowired
    private FeedbackRepository repo;

    @Autowired
    private EmailService emailService;

    @PostMapping
    public ResponseEntity<String> submitFeedback(@RequestBody Feedback fb) {

        // save feedback to database
        repo.save(fb);

        // send email to user
        emailService.sendFeedbackMail(fb.getEmail(), fb.getName());

        return ResponseEntity.ok("Feedback recorded successfully!");
    }
}
