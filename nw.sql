-- SELECT users.name,departments.name AS department_id FROM users
-- INNER JOIN departments
-- ON users.department_id =departments.id
-- WHERE role='professor'

-- SELECT users.name,courses.title,courses.fee FROM users
-- INNER JOIN courses
-- ON users.id =courses.instructor_id

-- SELECT u.name,c.title,c.fee FROM users u
-- INNER JOIN courses c
-- ON u.id =c.instructor_id

-- SELECT u.name AS student,c.title AS courses,e.enrolled_on FROM users u
-- INNER JOIN enrollments e
-- ON u.id=e.student_id

-- INNER JOIN courses c
-- ON e.course_id=c.id;


-- INSERT INTO enrollments (student_id, course_id)
-- VALUES
--     (10, 1), -- Rahul taking Advanced Next.js
--     (10, 3), -- Rahul taking PostgreSQL
--     (11, 4), -- Priya taking MERN Stack
--     (12, 1), -- Amit taking Advanced Next.js
--     (12, 2), -- Amit taking Data Structures
--     (13, 5), -- Sneha taking Machine Learning
--     (14, 6), -- Vikram taking Engineering Thermodynamics
--     (15, 7), -- Pooja taking Fluid Mechanics
--     (16, 6), -- Aakash taking Engineering Thermodynamics
--     (17, 8), -- Neha taking Automobile Engineering
--     (18, 9), -- Rohan taking Digital Logic
--     (19, 10), -- Ananya taking Microprocessors
--     (20, 3), -- Birat taking PostgreSQL
--     (21, 4), -- Dipendra taking MERN Stack
--     (22, 5); -- Niranjan taking Machine Learning

SELECT u.name AS student , e.course_id FROM users u
LEFT JOIN enrollments e
ON u.id = e.course_id
WHERE role='student'



SELECT * FROM users


SELECT u.name ,u.email FROM users u
LEFT JOIN enrollments e
ON u.id = e.student_id
WHERE role='student' AND e.course_id IS NULL;




SELECT e.student_id,c.title AS course_name FROM enrollments e
LEFT JOIN courses c
ON e.course_id =c.id

SELECT e.student_id,c.title AS course_name FROM courses c
RIGHT JOIN enrollments e
ON e.course_id	 =c.id








