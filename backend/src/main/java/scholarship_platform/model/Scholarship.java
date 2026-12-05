package scholarship_platform.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Scholarship {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String eligibleCourse;

    private String applicationLink;

    public Long getId() {
        return id;
    }

    public String getEligibleCourse() {
        return eligibleCourse;
    }

    public void setEligibleCourse(String eligibleCourse) {
        this.eligibleCourse = eligibleCourse;
    }

    public String getApplicationLink() {
        return applicationLink;
    }

    public void setApplicationLink(String applicationLink) {
        this.applicationLink = applicationLink;
    }
}

