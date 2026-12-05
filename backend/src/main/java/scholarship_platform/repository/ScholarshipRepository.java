package scholarship_platform.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import scholarship_platform.model.Scholarship;

public interface ScholarshipRepository extends JpaRepository<Scholarship, Long> {
}