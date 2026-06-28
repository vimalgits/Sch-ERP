export const students = [
  { id: "STU001", name: "Aarav Sharma", grade: "10th", section: "A", rollNo: 12, attendance: "95%", status: "Active" },
  { id: "STU002", name: "Priya Singh", grade: "10th", section: "B", rollNo: 24, attendance: "88%", status: "Active" },
  { id: "STU003", name: "Rohan Gupta", grade: "9th", section: "A", rollNo: 8, attendance: "92%", status: "Active" },
  { id: "STU004", name: "Sneha Patel", grade: "11th", section: "Science", rollNo: 15, attendance: "98%", status: "Active" },
  { id: "STU005", name: "Vikram Malhotra", grade: "8th", section: "C", rollNo: 31, attendance: "85%", status: "Pending" }
];

export const staff = [
  { id: "EMP001", name: "Mr. Rajesh Kumar", role: "Principal", department: "Administration", status: "Active" },
  { id: "EMP002", name: "Mrs. Meena Das", role: "Tr. Mathematics", department: "Academics", status: "Active" },
  { id: "EMP003", name: "Mr. Amit Verma", role: "Tr. Physics", department: "Academics", status: "Active" },
  { id: "EMP004", name: "Ms. Kavita Jain", role: "Librarian", department: "Library", status: "Active" },
  { id: "EMP005", name: "Mr. Suresh Yadav", role: "Accountant", department: "Finance", status: "On Leave" }
];

export const notifications = [
  { id: 1, title: "Fee Submission Deadline", message: "Last date to submit Q2 fees is Oct 15th.", type: "Warning", date: "2023-10-10" },
  { id: 2, title: "Annual Sports Day", message: "Sports day will be held on Nov 12th. Selections start next week.", type: "Info", date: "2023-10-09" },
  { id: 3, title: "Diwali Holidays", message: "School will remain closed from Oct 22nd to Oct 26th.", type: "Announcement", date: "2023-10-08" },
  { id: 4, title: "Staff Meeting", message: "Mandatory staff meeting on Friday at 3:00 PM.", type: "Internal", date: "2023-10-07" }
];

export const stats = {
  totalStudents: 1250,
  totalStaff: 85,
  totalRevenue: 2500000, // Dummy value
  averageAttendance: 92
};
