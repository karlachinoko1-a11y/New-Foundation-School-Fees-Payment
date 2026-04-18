-- SQL Schema for New Foundation Private School Fees Management System
-- Database: nfps_fees_system

CREATE DATABASE IF NOT EXISTS nfps_fees_system;
USE nfps_fees_system;

-- Students table
CREATE TABLE IF NOT EXISTS students (
    student_id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    section ENUM('Infant', 'Junior', 'Standard 8') NOT NULL,
    boarding BOOLEAN DEFAULT FALSE,
    parent_contact VARCHAR(100),
    total_paid DECIMAL(15, 2) DEFAULT 0.00,
    balance DECIMAL(15, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments table
CREATE TABLE IF NOT EXISTS payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(50) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    payment_method ENUM('Airtel Money', 'Mpamba', 'National Bank', 'FDH Bank') NOT NULL,
    reference_number VARCHAR(100) NOT NULL,
    payment_date DATE NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);

-- Admin users (if needed)
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Data Example
INSERT INTO students (student_id, name, section, boarding, parent_contact, balance) VALUES
('S001', 'John Phiri', 'Standard 8', TRUE, '+265 999 123 456', 660000),
('S002', 'Amina Banda', 'Junior', FALSE, '+265 888 765 432', 150000);
