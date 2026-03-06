# Smart Disposal System

A comprehensive waste management web application built with Java, JSP, Servlets, JDBC, MySQL, HTML, CSS, JavaScript, and ReactJS.

## Project Structure

- `src/main/java/com/smartdisposal/` - Java source code
  - `dao/` - Data Access Objects
  - `servlet/` - Servlets
- `src/main/webapp/` - Web resources
  - `css/` - Stylesheets
  - `js/` - JavaScript files
  - `jsp/` - JSP pages
  - `WEB-INF/` - Configuration
- `src/test/java/` - Unit tests
- `database_schema.sql` - Database schema and sample data
- `ER_Diagram.md` - Entity-Relationship diagram

## Features

- Real-time bin monitoring
- Building-wise filtering
- Maintenance staff management
- Transaction-safe database operations
- Responsive web interface
- React-based dashboard

## Setup Instructions

### Prerequisites
- Java 11+
- MySQL Server
- Apache Tomcat 9+
- Maven

### Database Setup
1. Create MySQL database: `smart_disposal`
2. Run `database_schema.sql` to create tables and insert sample data
3. Update database credentials in `DatabaseConnection.java`

### Build and Deploy
1. Clone the repository
2. Run `mvn clean package` to build the WAR file
3. Deploy `target/smart-disposal-1.0-SNAPSHOT.war` to Tomcat
4. Access the application at `http://localhost:8080/smart-disposal/`

## API Endpoints

- `GET /bins` - Retrieve all bin data
- `POST /bins` - Update bin level
- `GET /dashboard` - Dashboard with optional building filter

## Technologies Used

- **Front-end**: HTML, CSS, JavaScript, ReactJS
- **Back-end**: Java Servlets, JSP, JDBC
- **Database**: MySQL
- **Server**: Apache Tomcat
- **Build Tool**: Maven

## Sessions Overview

1. **HTML/CSS Front-end**: Static web pages with green-white theme
2. **Database Design**: ER model with entities for Building, Bin, Sensor, Staff
3. **SQL Implementation**: MySQL schema with CRUD operations
4. **JavaScript/DOM**: Dynamic interactivity for bin monitoring
5. **ReactJS Components**: Reusable components for dashboard
6. **JSP/Servlets/JDBC**: Server-side data retrieval and updates
7. **Transactions**: ACID-compliant database operations
8. **Testing/Deployment**: Unit tests and Tomcat deployment

## Architecture

The application follows a layered architecture:
- **Presentation Layer**: HTML/CSS/JS/React for UI
- **Application Layer**: Servlets for request handling
- **Business Logic Layer**: DAO classes for data operations
- **Data Layer**: MySQL database with transaction support

## Future Enhancements

- User authentication and authorization
- Real-time sensor data integration
- Mobile app development
- Advanced analytics and reporting
- IoT sensor connectivity