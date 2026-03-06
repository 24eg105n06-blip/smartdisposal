-- Smart Disposal Database Schema

CREATE DATABASE smart_disposal;
USE smart_disposal;

-- Building Table
CREATE TABLE Building (
    building_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    location VARCHAR(255)
);

-- Bin Table
CREATE TABLE Bin (
    bin_id INT PRIMARY KEY AUTO_INCREMENT,
    building_id INT,
    type VARCHAR(50),
    capacity INT,
    current_level INT DEFAULT 0,
    FOREIGN KEY (building_id) REFERENCES Building(building_id)
);

-- Sensor Table
CREATE TABLE Sensor (
    sensor_id INT PRIMARY KEY AUTO_INCREMENT,
    bin_id INT UNIQUE,
    type VARCHAR(50),
    status ENUM('active', 'inactive', 'faulty') DEFAULT 'active',
    FOREIGN KEY (bin_id) REFERENCES Bin(bin_id)
);

-- Staff Table
CREATE TABLE Staff (
    staff_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(50),
    contact VARCHAR(100)
);

-- Maintenance Table (for Bin-Staff relationship)
CREATE TABLE Maintenance (
    maintenance_id INT PRIMARY KEY AUTO_INCREMENT,
    bin_id INT,
    staff_id INT,
    scheduled_date DATE,
    status ENUM('pending', 'completed') DEFAULT 'pending',
    FOREIGN KEY (bin_id) REFERENCES Bin(bin_id),
    FOREIGN KEY (staff_id) REFERENCES Staff(staff_id)
);

-- Reading Table (for sensor readings)
CREATE TABLE Reading (
    reading_id INT PRIMARY KEY AUTO_INCREMENT,
    sensor_id INT,
    value INT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sensor_id) REFERENCES Sensor(sensor_id)
);

-- Reading Table
CREATE TABLE Reading (
    reading_id INT PRIMARY KEY AUTO_INCREMENT,
    sensor_id INT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    value DECIMAL(5,2),
    FOREIGN KEY (sensor_id) REFERENCES Sensor(sensor_id)
);

-- Insert Sample Data

INSERT INTO Building (name, location) VALUES
('Building A', 'Campus North'),
('Building B', 'Campus South');

INSERT INTO Bin (building_id, type, capacity) VALUES
(1, 'General', 100),
(1, 'Recycling', 80),
(2, 'General', 100),
(2, 'Organic', 60);

INSERT INTO Sensor (bin_id, type) VALUES
(1, 'Ultrasonic'),
(2, 'Weight'),
(3, 'Ultrasonic'),
(4, 'Weight');

INSERT INTO Staff (name, role, contact) VALUES
('John Doe', 'Maintenance', 'john@smartdisposal.com'),
('Jane Smith', 'Supervisor', 'jane@smartdisposal.com');

INSERT INTO Maintenance (bin_id, staff_id, scheduled_date) VALUES
(1, 1, '2023-10-01'),
(2, 1, '2023-10-02');

INSERT INTO Reading (sensor_id, value) VALUES
(1, 45.5),
(2, 30.0),
(3, 70.2),
(4, 15.8);

-- Sample Queries

-- Select all bins with building info
SELECT b.bin_id, b.type, b.capacity, b.current_level, bu.name AS building_name
FROM Bin b
JOIN Building bu ON b.building_id = bu.building_id;

-- Select bins that need emptying (current_level > 80% capacity)
SELECT bin_id, type, current_level, capacity
FROM Bin
WHERE current_level > 0.8 * capacity;

-- Aggregate: Average fill level per building
SELECT bu.name, AVG(b.current_level / b.capacity) * 100 AS avg_fill_percentage
FROM Bin b
JOIN Building bu ON b.building_id = bu.building_id
GROUP BY bu.building_id;