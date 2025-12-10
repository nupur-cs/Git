// Course class
class Course {
  constructor(id, title, capacity) {
    this.id = id;
    this.title = title;
    this.capacity = capacity;
    this.enrolledStudents = [];
    this.waitlist = [];
  }

  enroll(student) {
    // 1. Prevent duplicate enrollment
    if (this.enrolledStudents.includes(student)) {
      console.log(student.name + " is already enrolled");
      return false;
    }

    // 2. If course is full, add to waitlist
    if (this.enrolledStudents.length >= this.capacity) {
      this.waitlist.push(student);
      console.log(student.name + " added to waitlist");
      return false;
    }

    // 3. Enroll student
    this.enrolledStudents.push(student);
    console.log(student.name + " enrolled in " + this.title);
    return true;
  }

  // Remove student from course
  drop(student) {
    this.enrolledStudents = this.enrolledStudents.filter(
      s => s !== student
    );
    console.log(student.name + " dropped from " + this.title);

    // Move waitlist student to course
    if (this.waitlist.length > 0) {
      const nextStudent = this.waitlist.shift();
      this.enrolledStudents.push(nextStudent);
      console.log(nextStudent.name + " moved from waitlist");
    }
  }

  listStudents() {
    return this.enrolledStudents.map(s => s.name);
  }
}

// Student class
class Student {
  constructor(id, name, email) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  enrollIn(course) {
    course.enroll(this);
  }

  dropCourse(course) {
    course.drop(this);
  }
}

// OnlineCourse subclass
class OnlineCourse extends Course {
  constructor(id, title, capacity, platform) {
    super(id, title, capacity);
    this.platform = platform;
  }

  listStudents() {
    return this.enrolledStudents.map(
      s => s.name + " (online on " + this.platform + ")"
    );
  }
}

// modified code by nikhil 

const s1 = new Student(1, "Asha", "asha@example.com");
const s2 = new Student(2, "Ravi", "ravi@example.com");
const s3 = new Student(3, "Meera", "meera@example.com");
 
const c1 = new OnlineCourse("JS101", "JavaScript Basics", 2, "Zoom");
 
s1.enrollIn(c1);
s2.enrollIn(c1);
s3.enrollIn(c1); // goes to waitlist
 
console.log("Students:", c1.listStudents());
 
s1.dropCourse(c1); // Meera moves from waitlist
 
console.log("Students after drop:", c1.listStudents());
 
