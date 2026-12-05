package scholarship_platform.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import scholarship_platform.model.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
