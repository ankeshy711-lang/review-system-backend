-- Create the database
CREATE DATABASE IF NOT EXISTS product_review_db;
USE product_review_db;

-- Create the Product_Review table
CREATE TABLE IF NOT EXISTS Product_Review (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    user_id INT NOT NULL,
    username VARCHAR(255) NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    review_text VARCHAR(1000),
    review_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('Visible', 'Hidden', 'Reported') DEFAULT 'Visible',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO Product_Review (product_id, user_id, username, rating, review_text, status) VALUES
(101, 1, 'john_doe', 5, 'Excellent product! Highly recommended.', 'Visible'),
(101, 2, 'jane_smith', 4, 'Very good, but shipping was a bit slow.', 'Visible'),
(102, 3, 'angry_customer', 1, 'Terrible quality. Broke after one use.', 'Visible'),
(103, 4, 'tech_guru', 5, 'Best in its class.', 'Visible'),
(103, 5, 'spam_bot', 5, 'Buy cheap stuff here http://spam.link', 'Reported');
