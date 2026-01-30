-- Drop the database if it exists and then create it
DROP DATABASE IF EXISTS HealthDiary;
CREATE DATABASE HealthDiary;

USE HealthDiary;

CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    user_level VARCHAR(10) DEFAULT 'regular'
);

CREATE TABLE DiaryEntries (
    entry_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    entry_date DATE NOT NULL,
    mood VARCHAR(50),
    weight DECIMAL(5,2),
    sleep_hours INT,
    notes TEXT,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Medications (
    medication_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    frequency VARCHAR(50),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Exercises (
    exercise_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type VARCHAR(100) NOT NULL,
    duration INT NOT NULL,
    intensity VARCHAR(50),
    date DATE,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Nutrition (
    nutrition_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    meal_type VARCHAR(50) NOT NULL,
    calories INT,
    notes VARCHAR(255),
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Sleep (
    sleep_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    sleep_start DATETIME NOT NULL,
    sleep_end DATETIME NOT NULL,
    quality VARCHAR(50),
    notes VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Vitals (
    vital_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    blood_pressure VARCHAR(20),
    heart_rate VARCHAR(20),
    temperature DECIMAL(4, 2),
    measurement_date DATETIME NOT NULL,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    appointment_date DATETIME NOT NULL,
    doctor_name VARCHAR(100),
    purpose VARCHAR(255),
    notes TEXT,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- Insert sample data

INSERT INTO Users (username, password, email, created_at, user_level) VALUES
('johndoe', 'hashed_password', 'johndoe@example.com', '2024-01-01 09:00:00', 'regular'),
('janedoe', 'hashed_password', 'janedoe@example.com', '2024-01-02 10:00:00', 'admin'),
('alice_jones', 'hashed_password', 'alice@example.com', '2024-01-04 08:30:00', 'regular'),
('bob_brown', 'hashed_password', 'bob@example.com', '2024-01-05 07:45:00', 'regular');

INSERT INTO DiaryEntries (user_id, entry_date, mood, weight, sleep_hours, notes, created_at) VALUES
(1, '2024-01-10', 'Happy', 70.5, 8, 'Had a great workout session', '2024-01-10 20:00:00'),
(2, '2024-01-11', 'Satisfied', 65.0, 7, 'Met with friends, had a good time', '2024-01-11 21:00:00'),
(3, '2024-01-12', 'Tired', 68.0, 6, 'Work was demanding', '2024-01-12 22:00:00'),
(4, '2024-01-13', 'Energetic', 55.0, 9, 'Went for a morning run', '2024-01-13 18:00:00'),
(4, '2024-01-14', 'Relaxed', 75.0, 8, 'Spent the day reading', '2024-01-14 19:00:00');

INSERT INTO Medications (user_id, name, dosage, frequency, start_date, end_date) VALUES
(1, 'Vitamin D', '1000 IU', 'Daily', '2024-01-01', '2024-06-01'),
(2, 'Ibuprofen', '200 mg', 'As needed', '2024-01-05', '2024-01-20'),
(2, 'Amoxicillin', '500 mg', 'Every 8 hours', '2024-01-10', '2024-01-20'),
(4, 'Metformin', '500 mg', 'Twice a day', '2024-01-15', '2024-07-15'),
(2, 'Lisinopril', '10 mg', 'Daily', '2024-01-20', '2024-07-20');

INSERT INTO Exercises (user_id, type, duration, intensity, date) VALUES
(1, 'Running', 30, 'High', '2024-01-10'),
(3, 'Cycling', 45, 'Medium', '2024-01-11'),
(2, 'Swimming', 55, 'Low', '2024-01-12'),
(1, 'Swimming', 30, 'Medium', '2024-01-16'),
(3, 'Swimming', 60, 'Low', '2024-01-18'),
(3, 'Yoga', 50, 'Low', '2024-01-18'),
(1, 'Weight Training', 40, 'High', '2024-01-19');

INSERT INTO Nutrition (user_id, meal_type, calories, notes, created_at) VALUES
(1, 'Breakfast', 350, 'Oatmeal with fruits', '2024-01-10 08:00:00'),
(2, 'Lunch', 600, 'Grilled chicken salad', '2024-01-11 12:30:00'),
(3, 'Dinner', 800, 'Pasta with vegetables', '2024-01-12 19:00:00'),
(4, 'Snack', 200, 'Yogurt with honey', '2024-01-13 15:00:00'),
(1, 'Lunch', 550, 'Turkey sandwich', '2024-01-14 13:00:00');

INSERT INTO Sleep (user_id, sleep_start, sleep_end, quality, notes) VALUES
(1, '2024-01-09 22:30:00', '2024-01-10 06:30:00', 'Good', 'Felt rested'),
(2, '2024-01-10 23:00:00', '2024-01-11 07:00:00', 'Fair', 'Woke up once during the night'),
(3, '2024-01-11 22:00:00', '2024-01-12 05:30:00', 'Poor', 'Had trouble falling asleep'),
(4, '2024-01-12 21:30:00', '2024-01-13 06:00:00', 'Excellent', 'Slept through the night');

INSERT INTO Vitals (user_id, blood_pressure, heart_rate, temperature, measurement_date) VALUES
(1, '120/80', '72', 36.6, '2024-01-10 09:00:00'),
(2, '130/85', '78', 36.7, '2024-01-11 10:00:00'),
(3, '110/70', '68', 36.5, '2024-01-12 11:00:00'),
(4, '125/82', '75', 36.8, '2024-01-13 12:00:00');

INSERT INTO Appointments (user_id, appointment_date, doctor_name, purpose, notes) VALUES
(1, '2024-02-15 10:00:00', 'Dr. Smith', 'Annual Checkup', 'All vitals normal'),
(2, '2024-03-20 14:30:00', 'Dr. Johnson', 'Flu Symptoms', 'Prescribed medication'),
(3, '2024-04-10 09:00:00', 'Dr. Lee', 'Skin Rash', 'Recommended dermatologist visit'),
(4, '2024-05-05 11:15:00', 'Dr. Brown', 'Back Pain', 'Suggested physical therapy');
