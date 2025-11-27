export default interface Employees {
	Id: string;
	First_name: string;
	Last_name: string;
	Full_name: string;
	Display_name: string;
	Avatar_url: string;
	Date_of_birth: string; // ISO Date string
	Upcoming_birthday_date: string; // ISO Date string
	Email: string;
	Phone_number: string;
	Hire_date: string; // ISO Date string
	Start_date: string; // ISO Date string
	Termination_date: string;
	Tenure: string;  // Should be in years
	Job: {
		Title: string;
		Description: string;
		Id: string;
	};
	Employments: {
		Effective_date: string;
		Salary: string;
		Employment_type: string; // ENUM: full_time, part_time
	}
}
