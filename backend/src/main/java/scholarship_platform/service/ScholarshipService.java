package scholarship_platform.service;

import org.springframework.stereotype.Service;
import scholarship_platform.model.Scholarship;
import scholarship_platform.repository.ScholarshipRepository;

import java.util.List;

@Service
public class ScholarshipService {

    private final ScholarshipRepository scholarshipRepository;

    public ScholarshipService(ScholarshipRepository scholarshipRepository) {
        this.scholarshipRepository = scholarshipRepository;
    }

    public Scholarship createScholarship(Scholarship scholarship) {
        return scholarshipRepository.save(scholarship);
    }

    public List<Scholarship> getAllScholarships() {
        return scholarshipRepository.findAll();
    }

    public Scholarship getScholarshipById(Long id) {
        return scholarshipRepository.findById(id).orElse(null);
    }

    public void deleteScholarship(Long id) {
        scholarshipRepository.deleteById(id);
    }
}
