
CREATE DATABASE construxflow;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  password VARCHAR(255),
  role ENUM('contractor','worker','supplier','admin')
);
CREATE TABLE jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  contractor_id INT,
  title VARCHAR(100),
  location VARCHAR(100),
  workers_required INT,
  salary VARCHAR(50),
  FOREIGN KEY (contractor_id) REFERENCES users(id)
);
CREATE TABLE job_applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  job_id INT,
  worker_id INT,
  status ENUM('pending','approved','rejected') DEFAULT 'pending',
  FOREIGN KEY (job_id) REFERENCES jobs(id),
  FOREIGN KEY (worker_id) REFERENCES users(id)
);
CREATE TABLE materials (
  id INT AUTO_INCREMENT PRIMARY KEY,
  supplier_id INT,
  material_name VARCHAR(100),
  price VARCHAR(50),
  FOREIGN KEY (supplier_id) REFERENCES users(id)
);
CREATE TABLE material_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  contractor_id INT,
  supplier_id INT,
  material_id INT,
  status ENUM('pending','accepted','rejected') DEFAULT 'pending',
  FOREIGN KEY (contractor_id) REFERENCES users(id),
  FOREIGN KEY (supplier_id) REFERENCES users(id),
  FOREIGN KEY (material_id) REFERENCES materials(id)
);
